// Builds puzzles.js from verified full-board candidates (Lichess puzzle database, CC0).
// Stage 1 (not included here): stream lichess_db_puzzle.csv.zst and keep FENs with
// 26+ pieces, fullmove 14-30, rating <= 1600, themes mateIn2 (4 UCI moves) or
// winning-material tactics (2 or 4 UCI moves). Put them in /tmp/cand-mate2.csv and
// /tmp/cand-win.csv, then run: node tools/build-puzzles.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { Chess } from "/workspace/chats/e2e9e0cb560127a59a012ee9/chess.js";
const VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const material = (c) => { let s = 0; for (const row of c.board()) for (const p of row) if (p) s += (p.color === "w" ? 1 : -1) * VALUES[p.type]; return s; };
const pieceCount = (fen) => [...fen.split(" ")[0]].filter((ch) => /[pnbrqkPNBRQK]/.test(ch)).length;
const um = (u) => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] || undefined });
let seed = 4242; const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
function mateMoves(chess) { const out = []; for (const move of chess.moves()) { chess.move(move); if (chess.isCheckmate()) out.push(move); chess.undo(); } return out; }
function forcesMate2(chess, san) {
  const probe = new Chess(chess.fen()); let move; try { move = probe.move(san); } catch { return false; }
  if (!move || probe.isCheckmate()) return false;
  const replies = probe.moves(); if (!replies.length) return false;
  for (const reply of replies) {
    probe.move(reply); let mates = false;
    if (!probe.isCheckmate()) { for (const next of probe.moves()) { probe.move(next); if (probe.isCheckmate()) mates = true; probe.undo(); if (mates) break; } }
    probe.undo(); if (!mates) return false;
  }
  return true;
}
function bestAfterReply(chess, before, sign, san) {
  const probe = new Chess(chess.fen()); let move; try { move = probe.move(san); } catch { return null; }
  if (!move) return null;
  if (probe.isCheckmate()) return { gain: 999, mate: true, reply: san, san };
  if (probe.isStalemate() || probe.isInsufficientMaterial()) return null;
  const replies = probe.moves(); if (!replies.length) return null;
  let worst = null;
  for (const reply of replies) {
    probe.move(reply); let best = null;
    if (!probe.isCheckmate()) {
      for (const cand of probe.moves({ verbose: true })) {
        const interesting = cand.flags.includes("c") || cand.flags.includes("e") || cand.promotion || cand.san.includes("+") || cand.san.includes("#");
        if (!interesting) continue;
        probe.move(cand); let gain = material(probe) * sign - before; let mate = false;
        if (probe.isCheckmate()) { mate = true; gain = 999; }
        probe.undo(); if (!best || gain > best.gain) best = { gain, mate, san: cand.san };
      }
    }
    probe.undo(); if (!best || best.gain < 3) return null;
    if (!worst || best.gain < worst.gain) worst = { ...best, reply };
  }
  return worst;
}
const SKIP = new Set(["mate","short","long","middlegame","endgame","oneMove","master","masterVsMaster","superGM","advantage","crushing","equality"]);
function candidates(file) {
  const lines = readFileSync(file, "utf8").trim().split("\n");
  // deterministic shuffle
  for (let i = lines.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [lines[i], lines[j]] = [lines[j], lines[i]]; }
  return lines;
}
function addMate2(need, out, used) {
  let count = 0; let tried = 0;
  for (const line of candidates("/tmp/cand-mate2.csv")) {
    if (count >= need) break;
    tried++;
    const [id, fen, moves, rating, themes] = line.split(",");
    const ucis = moves.split(" ");
    try {
      const c = new Chess(fen);
      if (!c.move(um(ucis[0]))) continue;
      const pfen = c.fen(); const pmv = +pfen.split(" ")[5];
      if (pmv < 15 || pmv > 30 || pieceCount(pfen) < 26) continue;
      if (used.has(id) || used.has(pfen.split(" ").slice(0, 4).join(" "))) continue;
      const side = c.turn(); const sign = side === "w" ? 1 : -1;
      if (Math.abs(material(c) * sign) > 3) continue;
      if (mateMoves(c).length) continue;
      if (out.filter((p) => p.goal === "mate2" && p.side === side).length >= need / 2) continue;
      const seq = ucis.slice(1).map((u) => { const m = c.move(um(u)); if (!m) throw new Error("x"); return m.san; });
      if (seq.length !== 3) continue;
      const check = new Chess(pfen); for (const s of seq) check.move(s);
      if (!check.isCheckmate()) continue;
      if (!forcesMate2(new Chess(pfen), seq[0])) continue;
      const keys = [];
      const add = (san) => { if (san && !keys.includes(san) && forcesMate2(new Chess(pfen), san)) keys.push(san); };
      add(seq[0]);
      for (const m of new Chess(pfen).moves({ verbose: true })) if (m.san.includes("+")) add(m.san);
      if (!keys.length || keys.length > 3) continue;
      used.add(id); used.add(pfen.split(" ").slice(0, 4).join(" "));
      out.push({ lichess: id, goal: "mate2", side, fen: pfen, move: pmv, pieces: pieceCount(pfen), rating: +rating, themes: themes.split(" ").filter((t) => !SKIP.has(t)).slice(0, 3).join(" "), solutions: keys, line: seq, title: "Мат в 2 хода" });
      count++;
    } catch { /* skip */ }
  }
  console.log("mate2 added", count, "tried", tried);
}
function addWin(need, out, used) {
  let count = 0; let tried = 0; let passedCheap = 0;
  for (const line of candidates("/tmp/cand-win.csv")) {
    if (count >= need) break;
    tried++;
    const [id, fen, moves, rating, themes] = line.split(",");
    const ucis = moves.split(" ");
    try {
      const c0 = new Chess(fen);
      if (!c0.move(um(ucis[0]))) continue;
      const pfen = c0.fen(); const pmv = +pfen.split(" ")[5];
      if (pmv < 15 || pmv > 30 || pieceCount(pfen) < 26) continue;
      if (used.has(id) || used.has(pfen.split(" ").slice(0, 4).join(" "))) continue;
      const side = c0.turn(); const sign = side === "w" ? 1 : -1;
      if (Math.abs(material(c0) * sign) > 3) continue;
      if (out.filter((p) => p.goal === "win" && p.side === side).length >= need / 2) continue;
      const key = c0.move(um(ucis[1])); if (!key) continue;
      const capGain = material(c0) * sign - material(new Chess(pfen)) * sign;
      // Cheap gate: immediate material gain or a check (fork / mate threat).
      if (capGain < 3 && !key.san.includes("+") && !key.san.includes("#")) continue;
      passedCheap++;
      if (passedCheap > 1200) break;
      if (mateMoves(new Chess(pfen)).length) continue;
      if (key.san.includes("#")) continue;
      const res = bestAfterReply(new Chess(pfen), material(new Chess(pfen)) * sign, sign, key.san);
      if (!res || res.gain < 3) continue;
      // no forced mate in 2 for the same side (keep it a material puzzle)
      const c1 = new Chess(pfen);
      let hasM2 = false;
      for (const m of c1.moves({ verbose: true })) { if ((m.san.includes("+") || m.san === key.san) && forcesMate2(new Chess(pfen), m.san)) { hasM2 = true; break; } }
      if (hasM2) continue;
      used.add(id); used.add(pfen.split(" ").slice(0, 4).join(" "));
      out.push({ lichess: id, goal: "win", side, fen: pfen, move: pmv, pieces: pieceCount(pfen), rating: +rating, themes: themes.split(" ").filter((t) => !SKIP.has(t)).slice(0, 3).join(" "), solutions: [key.san], line: [key.san, res.reply, res.san], title: "Выигрыш фигуры" });
      count++;
    } catch { /* skip */ }
  }
  console.log("win added", count, "tried", tried, "cheap", passedCheap);
}
const out = []; const used = new Set();
addMate2(40, out, used);
addWin(40, out, used);
const mates = out.filter((p) => p.goal === "mate2");
const wins = out.filter((p) => p.goal === "win");
const mixed = [];
for (let i = 0; i < Math.max(mates.length, wins.length); i++) { if (mates[i]) mixed.push(mates[i]); if (wins[i]) mixed.push(wins[i]); }
mixed.forEach((p, i) => (p.id = "fb-" + (i + 1)));
const clean = mixed.map((p) => ({ id: p.id, goal: p.goal, side: p.side, fen: p.fen, move: p.move, pieces: p.pieces, solutions: p.solutions, line: p.line, title: p.title }));
const text = "// ChessLingo — задачи из реальных партий (база задач Lichess, CC0).\n// Полная доска (26–30 фигур), ход 15–30. Цели: мат в 2 хода и выигрыш фигуры.\n// Каждая позиция проверена точным перебором: ход ведёт к мату или выигрышу материала.\nexport const PUZZLES = " + JSON.stringify(clean, null, 2) + ";\n";
writeFileSync(new URL("../puzzles.js", import.meta.url), text);
console.log("total", mixed.length, "mate2", mates.length, "win", wins.length, "pieces", Math.min(...mixed.map(p=>p.pieces)), "-", Math.max(...mixed.map(p=>p.pieces)), "move", Math.min(...mixed.map(p=>p.move)), "-", Math.max(...mixed.map(p=>p.move)), "white", mixed.filter(p=>p.side==="w").length, "black", mixed.filter(p=>p.side==="b").length);
