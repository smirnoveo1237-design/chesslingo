// ChessLingo — шахматные задачи с движком Stockfish 17.1 lite.
// Движок оценивает каждый ход: бриллиант, лучший, отличный, хороший,
// упущенная возможность, ошибка, зевок.
import { Chess } from "./chess.js";
import { PUZZLES } from "./puzzles.js";

const ENGINE_URL = "engine/stockfish-17.1-lite-single-03e3232.js";
const STORE_KEY = "chesslingo-puzzles-v1";

const FILES = "abcdefgh";
const PIECES = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
const PIECE_NAMES = { k: "король", q: "ферзь", r: "ладья", b: "слон", n: "конь", p: "пешка" };
const PIECE_VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

const GRADES = {
  brilliant: { label: "Бриллиант", icon: "💎", cls: "brilliant", text: "Блестящий ход! Жертва ведёт к победе." },
  best: { label: "Лучший ход", icon: "🏆", cls: "best", text: "Лучший ход в позиции." },
  excellent: { label: "Отличный ход", icon: "✨", cls: "excellent", text: "Очень сильный ход." },
  good: { label: "Хороший ход", icon: "👍", cls: "good", text: "Неплохой ход, но есть вариант сильнее." },
  missed: { label: "Упущенная возможность", icon: "🎯", cls: "missed", text: "Была выигрышная позиция, но преимущество упущено." },
  mistake: { label: "Ошибка", icon: "⚠️", cls: "mistake", text: "Ошибка: преимущество перешло сопернику." },
  blunder: { label: "Зевок", icon: "💀", cls: "blunder", text: "Зевок: ход резко ухудшает позицию." }
};

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

function saveStore(data) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    // Без сохранения.
  }
}

function pieceValue(type) {
  return PIECE_VALUE[type] || 0;
}

function materialFor(chess, color) {
  let sum = 0;
  for (const row of chess.board()) {
    for (const piece of row) {
      if (piece && piece.color === color) sum += pieceValue(piece.type);
    }
  }
  return sum;
}

class Engine {
  constructor() {
    this.worker = null;
    this.ready = false;
    this.failed = false;
    this.name = "Stockfish 17.1 lite";
    this.chain = Promise.resolve();
    this.job = null;
  }

  start() {
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        resolve(this.ready);
      };

      try {
        this.worker = new Worker(ENGINE_URL);
      } catch {
        this.failed = true;
        finish();
        return;
      }

      this.worker.onerror = () => {
        this.failed = true;
        this.finishJob(null);
        finish();
      };

      this.worker.onmessage = (event) => {
        const line = typeof event.data === "string" ? event.data : String(event.data || "");
        if (line.startsWith("id name")) this.name = line.slice(7).trim() || this.name;
        if (line === "uciok") this.send("setoption name MultiPV value 1");
        if (line === "readyok") {
          this.ready = true;
          finish();
        }
        this.handleLine(line);
      };

      setTimeout(() => {
        if (!this.ready) {
          if (!this.failed) {
            this.failed = true;
            this.finishJob(null);
          }
          finish();
        }
      }, 15000);

      this.send("uci");
      this.send("isready");
    });
  }

  send(command) {
    try {
      if (this.worker) this.worker.postMessage(command);
    } catch {
      // ignore
    }
  }

  finishJob(result) {
    const job = this.job;
    this.job = null;
    if (job) job.resolve(result);
  }

  handleLine(line) {
    const job = this.job;
    if (!job) return;

    if (line.startsWith("info ")) {
      const multipvMatch = line.match(/ multipv (\d+)/);
      const scoreMatch = line.match(/ score (cp|mate) (-?\d+)/);
      const pvMatch = line.match(/ pv (.+)$/);
      if (scoreMatch && pvMatch) {
        const index = multipvMatch ? Number(multipvMatch[1]) : 1;
        const entry = {
          multipv: index,
          type: scoreMatch[1],
          value: Number(scoreMatch[2]),
          pv: pvMatch[1].trim().split(/\s+/)
        };
        job.lines[index] = entry;
      }
      return;
    }

    if (line.startsWith("bestmove")) {
      const best = line.split(/\s+/)[1] || null;
      const lines = job.lines.filter(Boolean);
      lines.sort((a, b) => a.multipv - b.multipv);
      const result = {
        best,
        lines,
        depth: job.depth
      };
      if (!best) {
        this.finishJob(null);
      } else {
        this.finishJob(result);
      }
    }
  }

  analyze(fen, options = {}) {
    const depth = options.depth || 10;
    const multiPv = options.multiPv || 1;

    const task = () =>
      new Promise((resolve) => {
        if (!this.ready || this.failed) {
          resolve(null);
          return;
        }
        this.job = { lines: [], depth, resolve };
        this.send(`setoption name MultiPV value ${multiPv}`);
        this.send(`position fen ${fen}`);
        this.send(`go depth ${depth}`);

        setTimeout(() => {
          if (this.job) {
            this.send("stop");
            setTimeout(() => {
              if (this.job) this.finishJob(null);
            }, 400);
          }
        }, options.timeout || 9000);
      });

    const run = this.chain.then(task, task);
    this.chain = run.catch(() => null);
    return run;
  }
}

function scoreToPawns(entry) {
  if (!entry) return 0;
  if (entry.type === "mate") {
    const sign = entry.value > 0 ? 1 : -1;
    return sign * (entry.value === 0 ? 0 : 8 + Math.min(4, Math.abs(entry.value)) * 0.25);
  }
  return entry.value / 100;
}

function formatScore(entry) {
  if (!entry) return "0.0";
  if (entry.type === "mate") return `M${Math.abs(entry.value)}`;
  const pawns = entry.value / 100;
  return (pawns > 0 ? "+" : pawns < 0 ? "−" : "") + Math.abs(pawns).toFixed(1);
}

function evalClassFromPawns(pawns) {
  if (pawns >= 0.8) return "pos";
  if (pawns <= -0.8) return "neg";
  return "eq";
}

function uciToSan(fen, uci) {
  if (!uci) return "";
  try {
    const probe = new Chess(fen);
    const move = probe.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      promotion: uci[4] || undefined
    });
    return move ? move.san : uci;
  } catch {
    return uci;
  }
}

export async function initializeChess(deps = {}) {
  const { awardXP, speakFeedback, updateProgress } = deps;
  const pane = document.getElementById("paneChess");
  if (!pane) return;

  const store = loadStore();
  store.solved = store.solved || {};
  store.index = typeof store.index === "number" ? store.index : 0;

  const engine = new Engine();

  // ---------- Разметка вкладки ----------
  pane.innerHTML = `
    <div class="art-hero chess-hero" style="--art: url('art/hero-chess.svg')">
      <div class="art-hero-body">
        <div class="tag">STOCKFISH 17.1 LITE · ${PUZZLES.length} ЗАДАЧ</div>
        <h2>♟ Шахматные задачи</h2>
        <p>Задачи из реальных партий: полная доска, ход 15–30. Мат в 2 хода или
        выигрыш фигуры. Движок оценивает каждый ход: бриллиант, лучший ход,
        упущенная возможность, ошибка или зевок.</p>
      </div>
    </div>

    <div class="layout chess-layout">
      <section class="card chess-board-card">
        <div class="puzzle-pills">
          <span class="pill" id="puzzleGoalPill"></span>
          <span class="pill" id="puzzleSidePill"></span>
          <span class="pill" id="puzzleCounter"></span>
        </div>

        <h2 id="puzzleTitle"></h2>
        <p class="muted" id="puzzlePrompt"></p>

        <div class="board-wrap">
          <div id="board" class="board" role="group" aria-label="Интерактивная шахматная доска"></div>
          <div class="eval-bar-wrap" aria-hidden="true">
            <div class="eval-bar"><div class="eval-fill" id="evalFill"></div></div>
            <span class="eval-text" id="evalText">0.0</span>
          </div>
        </div>

        <div id="chessStatus" class="status" role="status">Выберите задачу. Ходят белые или чёрные — смотри на подсказку.</div>
        <div id="classifyBadge" class="classify-badge" hidden></div>

        <div class="button-row">
          <button id="hintPuzzle" class="button secondary" type="button">💡 Подсказка</button>
          <button id="resetPuzzle" class="button secondary" type="button">↻ Заново</button>
          <button id="speakPuzzle" class="button secondary" type="button">🔊 Задание</button>
          <button id="nextPuzzle" class="button primary" type="button">Следующая →</button>
        </div>

        <p class="muted engine-line" id="engineStatus">⚙️ Движок загружается…</p>
      </section>

      <div class="right-column">
        <section class="card">
          <div class="tag">АНАЛИЗ</div>
          <h3>📊 Разбор ходов</h3>
          <p class="muted" id="engineBest">Оценка позиции появится после загрузки движка.</p>
          <div id="moveLog" class="move-log"></div>
        </section>

        <section class="card">
          <div class="tag">ЗАДАЧИ</div>
          <h3>🧩 Выбор задачи</h3>
          <p class="muted" id="puzzleStats"></p>
          <div id="puzzleDots" class="puzzle-dots"></div>
          <div class="button-row">
            <button id="prevPuzzle" class="button secondary" type="button">← Назад</button>
            <button id="randomPuzzle" class="button secondary" type="button">🎲 Случайная</button>
          </div>
        </section>
      </div>
    </div>
  `;

  const $ = (id) => pane.querySelector("#" + id);
  const board = $("board");
  const statusEl = $("chessStatus");
  const badgeEl = $("classifyBadge");
  const engineStatus = $("engineStatus");
  const engineBest = $("engineBest");
  const evalFill = $("evalFill");
  const evalText = $("evalText");
  const moveLog = $("moveLog");
  const dotsBox = $("puzzleDots");

  // ---------- Состояние ----------
  const chess = new Chess();
  let puzzleIndex = Math.min(Math.max(0, store.index), PUZZLES.length - 1);
  let puzzle = null;
  let playerColor = "w";
  let flipped = false;
  let selectedSquare = null;
  let legalMoves = [];
  let solved = false;
  let busy = false;
  let stage = 0;
  let lastMove = null;
  let replyLastMove = null;
  let hintSquare = null;
  let preAnalysis = null;
  let prePromise = null;
  let loadToken = 0;
  let moveLogItems = [];
  const cells = new Map();

  function setStatus(message, type = "") {
    statusEl.textContent = message;
    statusEl.className = `status ${type}`;
  }

  function setBadge(grade, extra = "") {
    if (!grade) {
      badgeEl.hidden = true;
      badgeEl.innerHTML = "";
      return;
    }
    const info = GRADES[grade];
    badgeEl.hidden = false;
    badgeEl.className = `classify-badge ${info.cls}`;
    badgeEl.innerHTML = `<span class="cb-icon">${info.icon}</span><span class="cb-text"><strong>${info.label}</strong>${extra ? `<small>${extra}</small>` : ""}</span>`;
  }

  // ---------- Доска ----------
  function createBoard() {
    board.replaceChildren();
    cells.clear();
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const squareName = FILES[col] + (8 - row);
        const cell = document.createElement("button");
        cell.type = "button";
        cell.dataset.square = squareName;
        cell.className = "square " + ((row + col) % 2 === 0 ? "light" : "dark");

        const piece = document.createElement("span");
        piece.className = "piece";
        cell.appendChild(piece);

        if (col === 0) {
          const rank = document.createElement("span");
          rank.className = "coordinate rank";
          rank.textContent = 8 - row;
          cell.appendChild(rank);
        }
        if (row === 7) {
          const file = document.createElement("span");
          file.className = "coordinate file";
          file.textContent = FILES[col];
          cell.appendChild(file);
        }

        cell.addEventListener("click", () => handleSquareClick(squareName));
        cells.set(squareName, cell);
        board.appendChild(cell);
      }
    }
  }

  function displaySquares() {
    // Возвращает порядок клеток с учётом переворота доски.
    const order = [];
    const files = flipped ? [...FILES].reverse() : [...FILES];
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const rank = flipped ? row + 1 : 8 - row;
        order.push(files[col] + rank);
      }
    }
    return order;
  }

  function renderBoard() {
    board.classList.toggle("flipped", flipped);
    const order = displaySquares();
    const checkSquare = chess.isCheck() ? findKingSquare(chess.turn()) : null;

    order.forEach((squareName, index) => {
      const cell = cells.get(squareName);
      if (!cell) return;
      board.appendChild(cell);
      const row = Math.floor(index / 8);
      const col = index % 8;
      cell.className = "square " + ((row + col) % 2 === 0 ? "light" : "dark");

      const chessPiece = chess.get(squareName);
      const pieceElement = cell.querySelector(".piece");
      pieceElement.textContent = chessPiece ? PIECES[chessPiece.type] + "\uFE0E" : "";
      pieceElement.className = "piece " + (chessPiece ? (chessPiece.color === "w" ? "white-piece" : "black-piece") : "");

      const rankEl = cell.querySelector(".coordinate.rank");
      if (rankEl) rankEl.textContent = squareName[1];
      const fileEl = cell.querySelector(".coordinate.file");
      if (fileEl) fileEl.textContent = squareName[0];

      const isLegal = legalMoves.includes(squareName);
      cell.classList.toggle("selected", squareName === selectedSquare);
      cell.classList.toggle("legal", isLegal);
      cell.classList.toggle("capture", isLegal && Boolean(chessPiece));
      cell.classList.toggle("last-move", Boolean(lastMove) && (squareName === lastMove.from || squareName === lastMove.to));
      cell.classList.toggle("in-check", squareName === checkSquare && Boolean(checkSquare));
      cell.classList.toggle("hint-square", squareName === hintSquare);

      let label = squareName;
      if (chessPiece) label += `, ${chessPiece.color === "w" ? "белые" : "чёрные"}, ${PIECE_NAMES[chessPiece.type]}`;
      if (isLegal) label += ", доступный ход";
      cell.setAttribute("aria-label", label);
      cell.setAttribute("aria-pressed", String(squareName === selectedSquare));
    });
  }

  function findKingSquare(color) {
    for (const row of chess.board()) {
      for (const piece of row) {
        if (piece && piece.type === "k" && piece.color === color) return piece.square;
      }
    }
    return null;
  }

  function clearSelection() {
    selectedSquare = null;
    legalMoves = [];
  }

  function selectPiece(squareName) {
    const piece = chess.get(squareName);
    if (!piece || piece.color !== chess.turn() || piece.color !== playerColor || solved || busy) return;
    selectedSquare = squareName;
    legalMoves = chess.moves({ square: squareName, verbose: true }).map((move) => move.to);
    renderBoard();
  }

  function handleSquareClick(squareName) {
    if (solved || busy) return;
    const piece = chess.get(squareName);

    if (selectedSquare === squareName) {
      clearSelection();
      renderBoard();
      return;
    }

    if (piece && piece.color === chess.turn() && piece.color === playerColor) {
      selectPiece(squareName);
      return;
    }

    if (selectedSquare) {
      attemptMove(selectedSquare, squareName);
    }
  }

  // ---------- Загрузка задачи ----------
  function goalLabel(item) {
    if (item.goal === "mate1") return "Мат в один ход";
    if (item.goal === "mate2") return "Мат в 2 хода";
    if (item.goal === "win") return "Выигрыш фигуры";
    return "Тактика: найди сильный ход";
  }

  function goalPrompt(item) {
    const who = item.side === "w" ? "белые" : "чёрные";
    if (item.goal === "mate1") return `Ходят ${who}. Поставь мат в один ход.`;
    if (item.goal === "mate2") {
      return `Ходят ${who}. Поставь мат в два хода: сделай ход, соперник ответит, затем поставь мат.`;
    }
    if (item.goal === "win") return `Ходят ${who}. Найди ход, который выигрывает фигуру.`;
    return `Ходят ${who}. Найди лучший ход: выиграй материал или поставь мат.`;
  }

  function goalPill(item) {
    if (item.goal === "mate1") return "🎯 Мат в 1 ход";
    if (item.goal === "mate2") return "🎯 Мат в 2 хода";
    if (item.goal === "win") return "⚔️ Выигрыш фигуры";
    return "⚔️ Тактика";
  }

  function loadPuzzle(index, options = {}) {
    puzzleIndex = ((index % PUZZLES.length) + PUZZLES.length) % PUZZLES.length;
    puzzle = PUZZLES[puzzleIndex];
    store.index = puzzleIndex;
    saveStore(store);
    loadToken++;
    const token = loadToken;

    chess.load(puzzle.fen);
    playerColor = chess.turn();
    flipped = playerColor === "b";
    selectedSquare = null;
    legalMoves = [];
    lastMove = null;
    replyLastMove = null;
    hintSquare = null;
    stage = 0;
    solved = false;
    busy = false;
    preAnalysis = null;
    moveLogItems = [];
    setBadge(null);

    $("puzzleGoalPill").textContent = goalPill(puzzle);
    $("puzzleSidePill").textContent = (playerColor === "w" ? "♔ Ход белых" : "♚ Ход чёрных");
    $("puzzleCounter").textContent = `Задача ${puzzleIndex + 1} из ${PUZZLES.length}`;
    $("puzzleTitle").textContent = goalLabel(puzzle);
    $("puzzlePrompt").textContent = goalPrompt(puzzle);

    const solvedNow = Boolean(store.solved[puzzle.id]);
    setStatus(
      solvedNow
        ? "Эта задача уже решена. Можно повторить или перейти к следующей."
        : "Выбери фигуру и клетку. После хода движок оценит его."
    );

    renderMoveLog();
    renderDots();
    updateStats();
    renderBoard();
    updateEvalFromPre(null);
    engineBest.textContent = "Движок анализирует позицию…";
    $("engineBest").classList.add("thinking");

    if (engine.ready) {
      prePromise = engine.analyze(puzzle.fen, { depth: 12, multiPv: 3, timeout: 10000 }).then((result) => {
        if (token !== loadToken) return null;
        preAnalysis = result;
        $("engineBest").classList.remove("thinking");
        showPreAnalysis();
        return result;
      });
    } else {
      prePromise = Promise.resolve(null);
    }
  }

  function renderDots() {
    dotsBox.replaceChildren();
    PUZZLES.forEach((item, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "puzzle-dot" + (i === puzzleIndex ? " current" : "") + (store.solved[item.id] ? " done" : "");
      dot.textContent = store.solved[item.id] ? "✓" : String(i + 1);
      dot.title = `Задача ${i + 1}: ${goalLabel(item)}`;
      dot.addEventListener("click", () => loadPuzzle(i));
      dotsBox.appendChild(dot);
    });
  }

  function updateStats() {
    const done = Object.values(store.solved).filter(Boolean).length;
    $("puzzleStats").textContent = `Решено ${done} из ${PUZZLES.length} задач. За каждую новую задачу +10 XP.`;
  }

  // entry — оценка с точки зрения игрока (не стороны, которая ходит в позиции).
  function renderEvalEntry(entry) {
    if (!entry) {
      evalFill.style.height = "50%";
      evalFill.className = "eval-fill";
      evalText.textContent = "…";
      evalText.className = "eval-text";
      return;
    }
    const forPlayer = scoreToPawns(entry);
    evalFill.style.height = `${Math.max(4, Math.min(96, 50 + (forPlayer / 6) * 50))}%`;
    evalFill.className = "eval-fill " + evalClassFromPawns(forPlayer);
    const shown = entry.type === "mate"
      ? `M${Math.abs(entry.value)}`
      : (forPlayer > 0 ? "+" : forPlayer < 0 ? "−" : "") + Math.abs(forPlayer).toFixed(1);
    evalText.textContent = shown;
    evalText.className = "eval-text " + evalClassFromPawns(forPlayer);
  }

  // analysis — оценка позиции, где ходит игрок (до его хода).
  function updateEvalFromPre(analysis) {
    if (!analysis || !analysis.lines || !analysis.lines.length) {
      renderEvalEntry(null);
      return;
    }
    renderEvalEntry(analysis.lines[0]);
  }

  function showPreAnalysis() {
    if (!preAnalysis || !preAnalysis.lines || !preAnalysis.lines.length) {
      engineBest.textContent = "Движок не смог оценить позицию. Решай задачу по подсказке.";
      return;
    }
    updateEvalFromPre(preAnalysis);
    const top = preAnalysis.lines[0];
    const bestSan = uciToSan(puzzle.fen, top.pv[0]);
    const score = formatScore(top);
    engineBest.innerHTML = `<strong>Ход ${playerColor === "w" ? "белых" : "чёрных"}.</strong> Оценка: <b>${score}</b>. Движок считает лучшим <b>${bestSan}</b> (глубина ${preAnalysis.depth || "?"}).`;
  }

  // ---------- Оценка хода ----------
  function classifyMove({ move, before, after, bestUci, bestSanBefore, fenBefore }) {
    const beforeVal = before ? scoreToPawns(before) : null;
    const afterVal = after ? scoreToPawns(after) : null;
    const playedUci = move.from + move.to + (move.promotion || "");
    const isBest = Boolean(bestUci) && playedUci === bestUci;

    if (beforeVal === null || afterVal === null) {
      // Без движка: подсказки из сгенерированных решений.
      if (puzzle.solutions.includes(move.san)) return "brilliant";
      return null;
    }

    const loss = beforeVal - afterVal;

    if (isBest) {
      const sacrifice = isSacrifice(move, after, fenBefore);
      return sacrifice ? "brilliant" : "best";
    }
    if (beforeVal >= 1.8 && afterVal < 0.8) return "missed";
    if (before && before.type === "mate" && before.value > 0 && !(after && after.type === "mate" && after.value > 0)) return "missed";
    if (loss <= 0.25) return "excellent";
    if (loss <= 0.8) return "good";
    if (loss <= 2.0) return "mistake";
    return "blunder";
  }

  function isSacrifice(move, afterEntry, fenBefore) {
    const replyUci = afterEntry && afterEntry.pv ? afterEntry.pv[0] : null;
    if (!replyUci) return false;
    // Позиция до хода игрока: иначе ход уже сделан и повторный ход нелегален.
    const probe = new Chess(fenBefore);
    try {
      if (!probe.move({ from: move.from, to: move.to, promotion: move.promotion || undefined })) return false;
    } catch {
      return false;
    }
    const before = materialFor(probe, playerColor);
    try {
      const reply = probe.move({
        from: replyUci.slice(0, 2),
        to: replyUci.slice(2, 4),
        promotion: replyUci[4] || undefined
      });
      if (!reply) return false;
    } catch {
      return false;
    }
    const after = materialFor(probe, playerColor);
    return before - after >= 2;
  }

  // ---------- Ход игрока ----------
  async function attemptMove(from, to) {
    if (solved || busy) return;
    const fenBefore = chess.fen();
    let move;
    try {
      move = chess.move({ from, to, promotion: "q" });
    } catch {
      setStatus("Этот ход нарушает шахматные правила.", "error");
      clearSelection();
      renderBoard();
      return;
    }

    busy = true;
    clearSelection();
    hintSquare = null;
    lastMove = { from: move.from, to: move.to, san: move.san };
    renderBoard();
    const token = loadToken;

    if (chess.isCheckmate()) {
      const detail = puzzle.goal === "mate2" ? "Мат! Задача решена." : "Мат! Задача решена.";
      moveLogItems.push({ san: move.san, grade: "best", detail, afterPawns: null });
      renderMoveLog();
      await finishSolved(move, null);
      return;
    }

    // Задача «мат в 2»: второй ход игрока обязан быть матом.
    if (puzzle.goal === "mate2" && stage >= 1) {
      moveLogItems.push({ san: move.san, grade: "mistake", detail: "Это не мат. Ищи мат вторым ходом.", afterPawns: null });
      renderMoveLog();
      setBadge("mistake", "Нужен мат!");
      setStatus(`Ход ${move.san} не ставит мат. Попробуй другой ход.`, "error");
      if (speakFeedback) speakFeedback("Not mate. Try another move.");
      setTimeout(() => {
        if (token !== loadToken) return;
        chess.undo();
        lastMove = replyLastMove;
        busy = false;
        renderBoard();
        setStatus("Ход отменён. Поставь мат вторым ходом.");
      }, 1500);
      return;
    }

    setStatus(`Ход ${move.san}. Движок оценивает позицию…`);
    const fenAfter = chess.fen();
    const pre = await prePromise;
    const beforeEntry = pre && pre.lines && pre.lines[0] ? pre.lines[0] : null;
    const after = await engine.analyze(fenAfter, { depth: 10, multiPv: 1, timeout: 8000 });
    if (token !== loadToken) return;

    const afterEntry = after && after.lines && after.lines[0] ? after.lines[0] : null;
    // После хода игрока ходит соперник, поэтому знак оценки меняем.
    const afterForPlayer = afterEntry ? { ...afterEntry, value: -afterEntry.value } : null;

    const grade = classifyMove({
      move,
      before: beforeEntry,
      after: afterForPlayer,
      bestUci: pre && pre.best,
      bestSanBefore: pre && pre.lines && pre.lines[0] ? uciToSan(puzzle.fen, pre.lines[0].pv[0]) : "",
      fenBefore
    });

    const bestSan = pre && pre.lines && pre.lines[0] ? uciToSan(puzzle.fen, pre.lines[0].pv[0]) : "";
    const afterPawns = afterForPlayer ? scoreToPawns(afterForPlayer) : null;
    const detail =
      (grade ? GRADES[grade].text : "") +
      (bestSan && grade !== "best" && grade !== "brilliant" ? ` Лучше было: ${bestSan}.` : "");

    moveLogItems.push({ san: move.san, grade, detail, afterPawns });
    renderMoveLog();
    if (afterForPlayer) renderEvalEntry(afterForPlayer);

    if (puzzle.goal === "mate2") {
      // Первый ход верный: соперник отвечает по линии, затем игрок ставит мат.
      if (puzzle.solutions.includes(move.san) && puzzle.line && puzzle.line[1]) {
        const replySan = puzzle.line[1];
        moveLogItems[moveLogItems.length - 1].detail = (grade ? GRADES[grade].text : "Верный первый ход.") + " Соперник отвечает.";
        renderMoveLog();
        setBadge(grade || "best", "Первый ход верный!");
        setStatus(`Ход ${move.san} — верно! Соперник отвечает ${replySan}…`, "success");
        await new Promise((resolve) => setTimeout(resolve, 900));
        if (token !== loadToken) return;
        let reply = null;
        try {
          reply = chess.move(replySan);
        } catch {
          reply = null;
        }
        if (reply) {
          lastMove = { from: reply.from, to: reply.to, san: reply.san };
          replyLastMove = lastMove;
          moveLogItems.push({ san: reply.san, grade: null, detail: "Ответ соперника." });
          renderMoveLog();
          stage = 1;
          busy = false;
          renderBoard();
          setStatus(`Соперник ответил ${reply.san}. Теперь поставь мат вторым ходом!`);
          return;
        }
      }
    }

    const isSolved =
      puzzle.goal === "mate1"
        ? chess.isCheckmate()
        : puzzle.goal === "mate2"
          ? false
          : puzzle.solutions.includes(move.san);

    if (isSolved) {
      await finishSolved(move, { grade, detail, afterPawns, bestSan });
      return;
    }

    // Не решение задачи: показываем оценку и возвращаем фигуру.
    setBadge(grade, afterPawns !== null ? `Оценка позиции: ${(afterPawns > 0 ? "+" : afterPawns < 0 ? "−" : "") + Math.abs(afterPawns).toFixed(1)}` : "");
    setStatus(
      grade
        ? `Ход ${move.san}: ${GRADES[grade].label.toLowerCase()}. Это не решение задачи — попробуй другой ход.`
        : `Ход ${move.san} не решает задачу. Попробуй другой ход.`,
      "error"
    );
    if (speakFeedback && grade && grade !== "best") speakFeedback("Not quite. Try another move.");

    setTimeout(() => {
      if (token !== loadToken) return;
      chess.undo();
      lastMove = replyLastMove;
      busy = false;
      renderBoard();
      updateEvalFromPre(pre);
      setStatus("Ход отменён. Попробуй ещё раз — подумай, какой ход сильнее.");
    }, 1500);
  }

  async function finishSolved(move, analysis) {
    const token = loadToken;
    solved = true;
    busy = false;
    const grade = analysis?.grade || "best";
    const firstTime = !store.solved[puzzle.id];
    store.solved[puzzle.id] = true;
    saveStore(store);
    renderDots();
    updateStats();

    // Для задачи «выигрыш фигуры» показываем продолжение после верного хода.
    if (puzzle.goal === "win" && puzzle.line && puzzle.line.length >= 3 && puzzle.line[0] === move.san) {
      const probe = new Chess(chess.fen());
      const follow = [];
      for (const san of puzzle.line.slice(1)) {
        let m = null;
        try {
          m = probe.move(san);
        } catch {
          m = null;
        }
        if (!m) break;
        follow.push(m.san);
      }
      if (follow.length >= 2) {
        moveLogItems.push({ san: follow[0], grade: null, detail: "Ответ соперника." });
        moveLogItems.push({ san: follow[1], grade: "best", detail: "Так ты выигрываешь фигуру." });
        renderMoveLog();
      }
    }

    let reward = 0;
    if (firstTime) {
      reward = 10;
      if (typeof awardXP === "function") awardXP("puzzle");
      if (typeof updateProgress === "function") updateProgress();
    }

    setBadge(grade, "Задача решена!");
    setStatus(
      `✓ Задача решена! Ход ${move.san} — ${GRADES[grade]?.label.toLowerCase() || "верно"}.` +
        (reward ? ` +${reward} XP` : " XP уже получен ранее."),
      "success"
    );
    renderBoard();
    if (speakFeedback) {
      const speech =
        puzzle.goal === "mate1"
          ? "Excellent! Checkmate!"
          : puzzle.goal === "mate2"
            ? "Excellent! Checkmate in two!"
            : puzzle.goal === "win"
              ? "Excellent! You win a piece!"
              : "Excellent! The best move!";
      speakFeedback(speech);
    }
    $("nextPuzzle").focus({ preventScroll: true });
  }

  // ---------- Журнал ходов ----------
  function renderMoveLog() {
    moveLog.replaceChildren();
    if (!moveLogItems.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "Сделай ход — здесь появится его оценка.";
      moveLog.appendChild(empty);
      return;
    }
    moveLogItems.forEach((item, i) => {
      const row = document.createElement("div");
      row.className = "move-row " + (item.grade ? GRADES[item.grade].cls : "unknown");
      const num = document.createElement("span");
      num.className = "move-num";
      num.textContent = String(i + 1);
      const san = document.createElement("strong");
      san.textContent = item.san;
      const chip = document.createElement("span");
      chip.className = "move-chip";
      const info = item.grade ? GRADES[item.grade] : null;
      chip.textContent = info ? `${info.icon} ${info.label}` : "—";
      row.append(num, san, chip);
      if (item.detail) {
        const detail = document.createElement("small");
        detail.textContent = item.detail;
        row.appendChild(detail);
      }
      moveLog.appendChild(row);
    });
  }

  // ---------- Кнопки ----------
  $("resetPuzzle").addEventListener("click", () => loadPuzzle(puzzleIndex));
  $("nextPuzzle").addEventListener("click", () => loadPuzzle(puzzleIndex + 1));
  $("prevPuzzle").addEventListener("click", () => loadPuzzle(puzzleIndex - 1));
  $("randomPuzzle").addEventListener("click", () => {
    let next = Math.floor(Math.random() * PUZZLES.length);
    if (next === puzzleIndex && PUZZLES.length > 1) next = (next + 1) % PUZZLES.length;
    loadPuzzle(next);
  });

  $("hintPuzzle").addEventListener("click", () => {
    if (solved) {
      setStatus("Задача уже решена. Нажми «Следующая» или выбери другую задачу.");
      return;
    }
    if (puzzle.goal === "mate2" && stage >= 1 && puzzle.line && puzzle.line[2]) {
      try {
        const probe = new Chess(chess.fen());
        const m = probe.move(puzzle.line[2]);
        if (m) {
          hintSquare = m.from;
          renderBoard();
          setStatus(`💡 Подсказка: мат начинается с поля ${hintSquare}.`);
          return;
        }
      } catch {
        // без подсказки
      }
    }
    if (preAnalysis && preAnalysis.lines && preAnalysis.lines[0]) {
      const uci = preAnalysis.lines[0].pv[0];
      hintSquare = uci.slice(0, 2);
      renderBoard();
      setStatus(`💡 Подсказка: сильный ход начинается с поля ${hintSquare}.`);
      return;
    }
    if (puzzle.goal === "mate1") {
      setStatus("💡 Подсказка: ищи ход, после которого у короля соперника нет ни одного спасения.");
    } else if (puzzle.goal === "mate2") {
      setStatus("💡 Подсказка: ищи шах или угрозу мата, от которой нет защиты.");
    } else if (puzzle.goal === "win") {
      setStatus("💡 Подсказка: посмотри на незащищённые фигуры, вилки и связки.");
    } else {
      setStatus("💡 Подсказка: посмотри на незащищённые фигуры и шахи.");
    }
  });

  $("speakPuzzle").addEventListener("click", () => {
    const who = playerColor === "w" ? "White" : "Black";
    let text = `${who} to move. Find the best move.`;
    if (puzzle && puzzle.goal === "mate1") text = `${who} to move. Find checkmate in one.`;
    else if (puzzle && puzzle.goal === "mate2") text = `${who} to move. Find checkmate in two.`;
    else if (puzzle && puzzle.goal === "win") text = `${who} to move. Find the move that wins a piece.`;
    if (deps.speakEnglish) deps.speakEnglish(text);
  });

  // ---------- Перетаскивание ----------
  let drag = null;
  board.addEventListener("pointerdown", (event) => {
    if (solved || busy || drag || !event.isPrimary || event.button !== 0) return;
    const cell = event.target.closest(".square");
    if (!cell) return;
    const square = cell.dataset.square;
    const piece = chess.get(square);
    drag = {
      id: event.pointerId,
      from: square,
      startX: event.clientX,
      startY: event.clientY,
      canDrag: Boolean(piece && piece.color === playerColor && piece.color === chess.turn()),
      dragging: false,
      ghost: null
    };
    try { board.setPointerCapture(event.pointerId); } catch {}
  });

  board.addEventListener("pointermove", (event) => {
    const state = drag;
    if (!state || state.id !== event.pointerId || !state.canDrag) return;
    if (!state.dragging && Math.hypot(event.clientX - state.startX, event.clientY - state.startY) > 7) {
      state.dragging = true;
      selectPiece(state.from);
      const piece = chess.get(state.from);
      const ghost = document.createElement("div");
      ghost.className = "drag-piece " + (piece.color === "w" ? "white-piece" : "black-piece");
      ghost.textContent = PIECES[piece.type] + "\uFE0E";
      ghost.style.fontSize = `${board.clientWidth / 10}px`;
      document.body.appendChild(ghost);
      state.ghost = ghost;
      const origin = cells.get(state.from)?.querySelector(".piece");
      if (origin) origin.style.opacity = "0.25";
    }
    if (state.dragging) {
      state.ghost.style.left = `${event.clientX}px`;
      state.ghost.style.top = `${event.clientY}px`;
    }
  });

  function clearDrag(state) {
    state?.ghost?.remove();
    if (state) {
      const origin = cells.get(state.from)?.querySelector(".piece");
      if (origin) origin.style.opacity = "";
    }
    drag = null;
  }

  board.addEventListener("pointerup", (event) => {
    const state = drag;
    if (!state || state.id !== event.pointerId) return;
    const targetEl = document.elementFromPoint(event.clientX, event.clientY);
    const targetCell = targetEl?.closest(".square");
    const target = targetCell && board.contains(targetCell) ? targetCell.dataset.square : null;
    clearDrag(state);
    if (state.dragging) {
      if (target && target !== state.from) attemptMove(state.from, target);
      else { clearSelection(); renderBoard(); }
    } else if (target === state.from) {
      handleSquareClick(state.from);
    }
  });

  board.addEventListener("pointercancel", () => {
    clearDrag(drag);
    clearSelection();
    renderBoard();
  });

  // ---------- Запуск ----------
  createBoard();
  const initialIndex = PUZZLES.findIndex((item) => !store.solved[item.id]);
  loadPuzzle(initialIndex >= 0 ? initialIndex : puzzleIndex);
  renderBoard();

  engine.start().then((ready) => {
    if (ready) {
      engineStatus.textContent = `⚙️ ${engine.name} готов · офлайн · GPLv3`;
      engineStatus.classList.add("ok");
      loadPuzzle(puzzleIndex);
    } else {
      engineStatus.textContent = "⚠️ Движок не загрузился. Задачи работают, но без оценки ходов.";
      engineStatus.classList.add("bad");
      engineBest.textContent = "Движок недоступен: проверка идёт по готовым решениям.";
    }
  });
}
