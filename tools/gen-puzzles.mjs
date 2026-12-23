// Generates puzzles.js: full-board chess puzzles from realistic games (move 15-30).
// Goals: "mate2" (forced mate in two) and "win" (win a piece / material).
// Games are played by the bundled Stockfish 17.1 lite. Every puzzle is verified
// by an exact chess.js search for mate-in-2 and for winning material.
import { writeFileSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { Chess } from "../chess.js";

const ENGINE = fileURLToPath(new URL("../engine/stockfish-17.1-lite-single-03e3232.js", import.meta.url));
const VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

let seed = 20261223;
function rnd() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}

class Engine {
  constructor() {
    this.proc = spawn(process.execPath, [ENGINE], { stdio: ["pipe", "pipe", "ignore"] });
    this.buffer = "";
    this.infos = new Map();
    this.resolver = null;
    this.ready = new Promise((resolve) => (this.readyResolve = resolve));
    this.queue = Promise.resolve();
    this.proc.stdout.on("data", (chunk) => {
      this.buffer += chunk.toString();
      let idx;
      while ((idx = this.buffer.indexOf("\n")) >= 0) {
        const line = this.buffer.slice(0, idx).trim();
        this.buffer = this.buffer.slice(idx + 1);
        this.handle(line);
      }
    });
    this.proc.stdin.write("uci\n");
  }
  handle(line) {
    if (line === "uciok") {
      this.proc.stdin.write("isready\n");
      return;
    }
    if (line === "readyok") {
      this.readyResolve();
      return;
    }
    if (line.startsWith("info ") && line.includes(" pv ")) {
      const mpv = Number((line.match(/ multipv (\d+)/) || [0, "1"])[1]);
      const sm = line.match(/ score (cp|mate) (-?\d+)/);
      if (sm) {
        const pv = line.split(" pv ")[1].trim().split(/\s+/);
        const prev = this.infos.get(mpv);
        // Keep the line from the deepest iteration only (mate score can repeat).
        this.infos.set(mpv, { multipv: mpv, type: sm[1], value: Number(sm[2]), pv });
      }
      return;
    }
    if (line.startsWith("bestmove")) {
      const lines = [...this.infos.values()].sort((a, b) => a.multipv - b.multipv);
      this.infos = new Map();
      const r = this.resolver;
      this.resolver = null;
      if (r) r({ best: line.split(/\s+/)[1], lines });
    }
  }
  analyze(fen, { depth = 8, multiPv = 1 } = {}) {
    this.queue = this.queue.then(
      () =>
        new Promise((resolve) => {
          this.resolver = resolve;
          this.proc.stdin.write(`setoption name MultiPV value ${multiPv}\n`);
          this.proc.stdin.write(`position fen ${fen}\n`);
          this.proc.stdin.write(`go depth ${depth}\n`);
        })
    );
    return this.queue;
  }
  close() {
    try {
      this.proc.stdin.write("quit\n");
      this.proc.kill();
    } catch {}
  }
}

const uciMove = (c, uci) => ({
  from: uci.slice(0, 2),
  to: uci.slice(2, 4),
  promotion: uci[4] || undefined
});

function material(chess) {
  let sum = 0;
  for (const row of chess.board()) {
    for (const piece of row) {
      if (piece) sum += (piece.color === "w" ? 1 : -1) * VALUES[piece.type];
    }
  }
  return sum;
}

function pieceCount(fen) {
  let n = 0;
  for (const ch of fen.split(" ")[0]) if (/[pnbrqkPNBRQK]/.test(ch)) n++;
  return n;
}

function mateMoves(chess) {
  const out = [];
  for (const move of chess.moves()) {
    chess.move(move);
    if (chess.isCheckmate()) out.push(move);
    chess.undo();
  }
  return out;
}

// True if `san` forces checkmate with the next player move (exact check).
function forcesMate2(chess, san) {
  const probe = new Chess(chess.fen());
  let move;
  try {
    move = probe.move(san);
  } catch {
    return false;
  }
  if (!move || probe.isCheckmate()) return false;
  const replies = probe.moves();
  if (!replies.length) return false;
  for (const reply of replies) {
    probe.move(reply);
    let mates = false;
    if (!probe.isCheckmate()) {
      for (const next of probe.moves()) {
        probe.move(next);
        if (probe.isCheckmate()) mates = true;
        probe.undo();
        if (mates) break;
      }
    }
    probe.undo();
    if (!mates) return false;
  }
  return true;
}

// After the first move and every opponent reply, the player must be able to
// capture material worth >= 3 (compared with the material before the first move)
// or give checkmate. Returns the worst case: { gain, reply, san } or null.
function bestAfterReply(chess, before, sign, san) {
  const probe = new Chess(chess.fen());
  let move;
  try {
    move = probe.move(san);
  } catch {
    return null;
  }
  if (!move) return null;
  if (probe.isCheckmate()) return { gain: 999, mate: true, reply: san, san };
  if (probe.isStalemate() || probe.isInsufficientMaterial()) return null;
  const replies = probe.moves();
  if (!replies.length) return null;
  let worst = null;
  for (const reply of replies) {
    probe.move(reply);
    let best = null;
    if (!probe.isCheckmate()) {
      for (const cand of probe.moves({ verbose: true })) {
        const interesting =
          cand.flags.includes("c") || cand.flags.includes("e") || cand.promotion || cand.san.includes("+") || cand.san.includes("#");
        if (!interesting) continue;
        probe.move(cand);
        let gain = material(probe) * sign - before;
        let mate = false;
        if (probe.isCheckmate()) {
          mate = true;
          gain = 999;
        }
        probe.undo();
        if (!best || gain > best.gain) best = { gain, mate, san: cand.san };
      }
    }
    probe.undo();
    if (!best || best.gain < 3) return null;
    if (!worst || best.gain < worst.gain) worst = { ...best, reply };
  }
  return worst;
}

function winningMoves(chess) {
  const side = chess.turn();
  const sign = side === "w" ? 1 : -1;
  const before = material(chess) * sign;
  const out = [];
  for (const move of chess.moves()) {
    const res = bestAfterReply(chess, before, sign, move);
    if (res && res.gain >= 3) out.push({ san: move, line: [move, res.reply, res.san] });
  }
  return out;
}

async function selfPlayGame(engine, plies = 62) {
  const chess = new Chess();
  for (let ply = 0; ply < plies; ply++) {
    if (chess.isGameOver()) break;
    const { lines } = await engine.analyze(chess.fen(), { depth: 5, multiPv: 6 });
    const usable = lines.filter((l) => l.pv && l.pv[0] && l.pv[0] !== "(none)");
    if (!usable.length) break;
    // Mostly good moves, but sometimes a weaker move. This keeps the game
    // realistic and creates tactical chances (mate in 2, loose pieces).
    let pick = 0;
    const r = rnd();
    if (ply >= 20 && r < 0.16) pick = Math.min(usable.length - 1, 3 + Math.floor(rnd() * 3));
    else if (r < 0.4) pick = 1;
    else if (r < 0.6) pick = 2;
    const choice = usable[Math.min(pick, usable.length - 1)];
    try {
      if (!chess.move(uciMove(chess, choice.pv[0]))) break;
    } catch {
      break;
    }
  }
  return chess.history();
}

function replay(sans) {
  const c = new Chess();
  for (const san of sans) c.move(san);
  return c;
}

function uciToSan(chess, uci) {
  if (!uci) return null;
  try {
    const probe = new Chess(chess.fen());
    const m = probe.move(uciMove(probe, uci));
    return m ? m.san : null;
  } catch {
    return null;
  }
}

function uciToSanLine(chess, pv) {
  const probe = new Chess(chess.fen());
  const out = [];
  for (const u of pv) {
    const m = probe.move(uciMove(probe, u));
    if (!m) break;
    out.push(m.san);
  }
  return out;
}

// Build a legal mate-in-2 line: key move from solutions, a reply, and a mating move.
function buildLine(fen, solutions, pvLine) {
  const candidates = [];
  if (pvLine && pvLine.length >= 3 && solutions.includes(pvLine[0])) candidates.push(pvLine.slice(0, 3));
  const chess = new Chess(fen);
  for (const key of solutions) {
    const after = new Chess(fen);
    after.move(key);
    for (const reply of after.moves()) {
      const probe = new Chess(fen);
      probe.move(key);
      probe.move(reply);
      let found = null;
      for (const next of probe.moves()) {
        probe.move(next);
        if (probe.isCheckmate()) {
          found = next;
          probe.undo();
          break;
        }
        probe.undo();
      }
      if (found) {
        candidates.push([key, reply, found]);
        break;
      }
    }
    if (candidates.length >= 2) break;
  }
  for (const line of candidates) {
    try {
      const c = new Chess(fen);
      for (const san of line) c.move(san);
      if (c.isCheckmate()) return line;
    } catch {}
  }
  return null;
}

const TARGETS = { mate2: Number(process.env.M2 || 40), win: Number(process.env.WIN || 40) };
const MAX_GAMES = Number(process.env.GAMES || 120);
const MIN_PIECES = 26;
const moveOf = (fen) => Number(fen.split(" ")[5]);
const puzzles = [];
const seen = new Set();
const count = (goal) => puzzles.filter((p) => p.goal === goal).length;

async function main() {
  const engine = new Engine();
  await engine.ready;
  let game = 0;
  while ((count("mate2") < TARGETS.mate2 || count("win") < TARGETS.win) && game < MAX_GAMES) {
    game++;
    const sans = await selfPlayGame(engine, 64);
    for (let ply = 29; ply < sans.length && ply <= 59; ply++) {
      if (count("mate2") >= TARGETS.mate2 && count("win") >= TARGETS.win) break;
      const chess = replay(sans.slice(0, ply));
      const fen = chess.fen();
      const key = fen.split(" ").slice(0, 4).join(" ");
      if (seen.has(key)) continue;
      const mv = moveOf(fen);
      if (mv < 15 || mv > 30) continue;
      const pieces = pieceCount(fen);
      if (pieces < MIN_PIECES) continue;
      if (chess.isGameOver() || chess.isCheck()) continue;
      const side = chess.turn();
      const sign = side === "w" ? 1 : -1;
      if (Math.abs(material(chess) * sign) > 2) continue;
      if (mateMoves(chess).length) continue; // no mate in 1 — too easy

      const probe = await engine.analyze(fen, { depth: 8, multiPv: 5 });
      const mateLines = probe.lines.filter((l) => l.type === "mate" && l.value === 2);
      const hasMate1 = probe.lines.some((l) => l.type === "mate" && l.value === 1);
      const hasMate = probe.lines.some((l) => l.type === "mate");

      if (count("mate2") < TARGETS.mate2 && mateLines.length && !hasMate1) {
        // Candidate keys: engine mate-2 lines plus every checking move.
        const found = [];
        const tryKey = (san) => {
          if (!san || found.includes(san)) return;
          if (forcesMate2(chess, san)) found.push(san);
        };
        for (const l of mateLines) tryKey(uciToSan(chess, l.pv[0]));
        for (const m of chess.moves({ verbose: true })) {
          if (m.san.includes("+")) {
            tryKey(m.san);
            if (found.length >= 3) break;
          }
        }
        if (found.length >= 1 && found.length <= 3) {
          const pvLine = uciToSanLine(chess, mateLines[0].pv);
          const line = buildLine(fen, found, pvLine);
          if (line && line.length === 3) {
            seen.add(key);
            puzzles.push({
              id: "fb-0",
              goal: "mate2",
              side,
              fen,
              move: mv,
              pieces,
              solutions: found,
              line,
              title: "Мат в 2 хода"
            });
            continue;
          }
        }
      }

      if (count("win") < TARGETS.win && !hasMate) {
        const top = probe.lines.filter((l) => l.type === "cp" && l.value >= 100).map((l) => uciToSan(chess, l.pv[0]));
        if (top.length) {
          const wins = winningMoves(chess);
          const inTop = wins.filter((w) => top.includes(w.san));
          const solutions = inTop.length ? inTop : wins;
          if (solutions.length >= 1 && solutions.length <= 3) {
            seen.add(key);
            puzzles.push({
              id: "fb-0",
              goal: "win",
              side,
              fen,
              move: mv,
              pieces,
              solutions: solutions.map((s) => s.san),
              line: solutions[0].line,
              title: "Выигрыш фигуры"
            });
          }
        }
      }
    }
    if (game % 5 === 0) {
      console.log(`game ${game}: mate2 ${count("mate2")}/${TARGETS.mate2}, win ${count("win")}/${TARGETS.win}`);
    }
  }
  engine.close();

  // Mix goals so puzzles alternate.
  const mates = puzzles.filter((p) => p.goal === "mate2");
  const wins = puzzles.filter((p) => p.goal === "win");
  const mixed = [];
  for (let i = 0; i < Math.max(mates.length, wins.length); i++) {
    if (mates[i]) mixed.push(mates[i]);
    if (wins[i]) mixed.push(wins[i]);
  }
  mixed.forEach((p, i) => (p.id = "fb-" + (i + 1)));

  // Final validation.
  let bad = 0;
  for (const p of mixed) {
    try {
      if (pieceCount(p.fen) < MIN_PIECES || moveOf(p.fen) < 15 || moveOf(p.fen) > 30) throw new Error("shape");
      const probe = new Chess(p.fen);
      if (p.goal === "mate2") {
        if (!p.solutions.length) throw new Error("no-solution");
        for (const san of p.solutions) {
          if (!forcesMate2(new Chess(p.fen), san)) throw new Error("mate2 " + san);
        }
        const line = new Chess(p.fen);
        for (const san of p.line) line.move(san);
        if (!line.isCheckmate()) throw new Error("line");
      } else {
        const side = probe.turn();
        const sign = side === "w" ? 1 : -1;
        const before = material(probe) * sign;
        for (const san of p.solutions) {
          const res = bestAfterReply(new Chess(p.fen), before, sign, san);
          if (!res || res.gain < 3) throw new Error("win " + san);
        }
      }
    } catch (e) {
      bad++;
      console.error("BAD", p.id, e.message, p.fen);
    }
  }

  const out =
    "// ChessLingo — задачи из реальных партий: полная доска, ход 15–30.\n" +
    "// Цели: мат в 2 хода и выигрыш фигуры. Все позиции проверены точным перебором.\n" +
    "export const PUZZLES = " +
    JSON.stringify(mixed, null, 2) +
    ";\n";
  writeFileSync(new URL("../puzzles.js", import.meta.url), out);
  console.log(
    "games", game,
    "puzzles", mixed.length,
    "mate2", mates.length,
    "win", wins.length,
    "bad", bad,
    "pieces", mixed.length ? Math.min(...mixed.map((p) => p.pieces)) + "-" + Math.max(...mixed.map((p) => p.pieces)) : "-",
    "move", mixed.length ? Math.min(...mixed.map((p) => p.move)) + "-" + Math.max(...mixed.map((p) => p.move)) : "-",
    "bytes", out.length
  );
  if (bad) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
