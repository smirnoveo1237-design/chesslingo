// ChessLingo — задачи из реальных партий (база задач Lichess, CC0).
// Полная доска (26–30 фигур), ход 15–30. Цели: мат в 2 хода и выигрыш фигуры.
// Каждая позиция проверена точным перебором: ход ведёт к мату или выигрышу материала.
export const PUZZLES = [
  {
    "id": "fb-1",
    "goal": "mate2",
    "side": "b",
    "fen": "2k4r/1ppb1p2/p2p3q/2bNpPpr/1PP1P3/3P1N1P/P2Q2BK/R4R2 b - - 0 21",
    "move": 21,
    "pieces": 27,
    "solutions": [
      "Rxh3+"
    ],
    "line": [
      "Rxh3+",
      "Bxh3",
      "Qxh3#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-2",
    "goal": "win",
    "side": "w",
    "fen": "r1bqk2r/pp3pp1/4p2p/2p1n1b1/2P1Q1P1/P2PB3/1P1N4/R2K1B1R w kq - 2 17",
    "move": 17,
    "pieces": 26,
    "solutions": [
      "Qxe5"
    ],
    "line": [
      "Qxe5",
      "Bxe3",
      "Qxe3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-3",
    "goal": "mate2",
    "side": "w",
    "fen": "r2q1rk1/ppp2pb1/7n/3Pp1Np/2BnN2P/3Q4/PPP1b3/R1B2RK1 w - - 2 16",
    "move": 16,
    "pieces": 27,
    "solutions": [
      "Nf6+"
    ],
    "line": [
      "Nf6+",
      "Qxf6",
      "Qh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-4",
    "goal": "win",
    "side": "b",
    "fen": "2kr2nr/ppp3pp/1q3p2/3Pp2b/N2n4/PB2QP2/1PP1N1PP/R4RK1 b - - 2 15",
    "move": 15,
    "pieces": 28,
    "solutions": [
      "Nxe2+"
    ],
    "line": [
      "Nxe2+",
      "Kf2",
      "Qxe3+"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-5",
    "goal": "mate2",
    "side": "b",
    "fen": "rn2k1nr/pp3pp1/2p5/3P4/3Pp3/1PN3bq/P2NP2P/R1B2QKR b kq - 1 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Bxh2+"
    ],
    "line": [
      "Bxh2+",
      "Rxh2",
      "Qxh2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-6",
    "goal": "win",
    "side": "w",
    "fen": "r3k2r/p1p1bppp/1pb1p3/1B1qP3/PP6/2B5/2P2PPP/R2Q1RK1 w kq - 3 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Qxd5"
    ],
    "line": [
      "Qxd5",
      "exd5",
      "Bxc6+"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-7",
    "goal": "mate2",
    "side": "b",
    "fen": "r4rk1/pp3ppp/3b1nb1/2p5/2Np2P1/1P1Pq2P/PBP1P1B1/R2QK2R b KQ - 1 16",
    "move": 16,
    "pieces": 28,
    "solutions": [
      "Bg3+"
    ],
    "line": [
      "Bg3+",
      "Kf1",
      "Qf2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-8",
    "goal": "win",
    "side": "w",
    "fen": "r1b2r2/1p3pbk/p1n3pp/2p1p3/4P3/2Pq1NQ1/P3NPPP/R1B2RK1 w - - 0 17",
    "move": 17,
    "pieces": 27,
    "solutions": [
      "Ng5+"
    ],
    "line": [
      "Ng5+",
      "hxg5",
      "Qxd3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-9",
    "goal": "mate2",
    "side": "w",
    "fen": "r1b4r/1p1nkppp/pq1Np3/2b1P3/2PN4/8/PP3QPP/R3KB1R w KQ - 2 16",
    "move": 16,
    "pieces": 26,
    "solutions": [
      "Qxf7+"
    ],
    "line": [
      "Qxf7+",
      "Kd8",
      "Nxe6#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-10",
    "goal": "win",
    "side": "w",
    "fen": "r4rk1/pp3pb1/q4npp/4n3/2NNp2P/2P1B3/PP2QPP1/1K1R3R w - - 2 19",
    "move": 19,
    "pieces": 26,
    "solutions": [
      "Nxe5"
    ],
    "line": [
      "Nxe5",
      "Qxe2",
      "Nxe2"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-11",
    "goal": "mate2",
    "side": "w",
    "fen": "r2q3r/2p2pp1/1pn2nk1/p1bpp1p1/P3P1N1/2PP3Q/1P3PP1/RNB1K2R w KQ - 4 16",
    "move": 16,
    "pieces": 29,
    "solutions": [
      "Nxe5+"
    ],
    "line": [
      "Nxe5+",
      "Nxe5",
      "Qf5#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-12",
    "goal": "win",
    "side": "w",
    "fen": "2kr3r/1pp2qpp/p2b1p2/2pNn3/4P1b1/4BN2/PPP1QPPP/R4R1K w - - 6 18",
    "move": 18,
    "pieces": 28,
    "solutions": [
      "Nxe5"
    ],
    "line": [
      "Nxe5",
      "Bxe5",
      "Qxg4+"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-13",
    "goal": "mate2",
    "side": "w",
    "fen": "1r2r1k1/2qb1p1p/4pQp1/p2pPnN1/2p5/2P5/PP3PPP/RN3RK1 w - - 6 22",
    "move": 22,
    "pieces": 26,
    "solutions": [
      "Qxf7+"
    ],
    "line": [
      "Qxf7+",
      "Kh8",
      "Qxh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-14",
    "goal": "win",
    "side": "w",
    "fen": "r3k2r/bppb2qn/p1np4/4ppB1/PPB1P2P/2PP4/3N1PP1/R2Q1RK1 w kq - 1 16",
    "move": 16,
    "pieces": 29,
    "solutions": [
      "Qh5+"
    ],
    "line": [
      "Qh5+",
      "Kf8",
      "Qxh7"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-15",
    "goal": "mate2",
    "side": "b",
    "fen": "r4rk1/1R2bpp1/1Rp1q2p/p1Pp2n1/3PpB2/2N1P1P1/P1BQ1PK1/8 b - - 0 24",
    "move": 24,
    "pieces": 26,
    "solutions": [
      "Qh3+"
    ],
    "line": [
      "Qh3+",
      "Kg1",
      "Nf3#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-16",
    "goal": "win",
    "side": "b",
    "fen": "r4rk1/2q2pbp/p3b1p1/1pB1PpN1/2p5/N1P2Q2/PP4PP/R4R1K b - - 0 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Qxc5"
    ],
    "line": [
      "Qxc5",
      "Nxe6",
      "fxe6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-17",
    "goal": "mate2",
    "side": "w",
    "fen": "r1bq1rk1/4bpp1/2p1pn1p/1p2n3/p2PN3/2PQ4/PPB2PPP/R1B1R1K1 w - - 0 16",
    "move": 16,
    "pieces": 29,
    "solutions": [
      "Nxf6+"
    ],
    "line": [
      "Nxf6+",
      "Bxf6",
      "Qh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-18",
    "goal": "win",
    "side": "w",
    "fen": "2kr2r1/1bp2p2/pp4q1/2nNp3/P3Pb1p/2PB1N2/1P2QPP1/R4R1K w - - 6 25",
    "move": 25,
    "pieces": 26,
    "solutions": [
      "Ne7+"
    ],
    "line": [
      "Ne7+",
      "Kd7",
      "Nxg6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-19",
    "goal": "mate2",
    "side": "b",
    "fen": "3r1rk1/ppq1Bpp1/2p4p/2n5/1P2p1n1/P1N1P2P/2P1QPP1/R2R2K1 b - - 0 19",
    "move": 19,
    "pieces": 26,
    "solutions": [
      "Qh2+"
    ],
    "line": [
      "Qh2+",
      "Kf1",
      "Qh1#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-20",
    "goal": "win",
    "side": "w",
    "fen": "3r1r2/pp3ppk/1bppqn2/4p1p1/3PP2B/1P3N1P/1PP2P2/R2QR1K1 w - - 0 18",
    "move": 18,
    "pieces": 27,
    "solutions": [
      "Nxg5+"
    ],
    "line": [
      "Nxg5+",
      "Kg8",
      "Nxe6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-21",
    "goal": "mate2",
    "side": "w",
    "fen": "2krq2r/p1p1n1p1/1pPpp3/4p3/Q1P1P2p/2PB4/P4PPP/R3K2R w KQ - 3 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Qa6+"
    ],
    "line": [
      "Qa6+",
      "Kb8",
      "Qb7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-22",
    "goal": "win",
    "side": "b",
    "fen": "r3kb1r/1pq2pp1/4p1p1/p1Ppn3/1P1B1Q2/2P5/P4PPP/RN3RK1 b kq - 1 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Nf3+"
    ],
    "line": [
      "Nf3+",
      "gxf3",
      "Qxf4"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-23",
    "goal": "mate2",
    "side": "w",
    "fen": "1r2rk2/p1qn1p1p/b1p3p1/4pNQ1/2PpP3/P5P1/4PPBP/R4RK1 w - - 0 21",
    "move": 21,
    "pieces": 26,
    "solutions": [
      "Qh6+"
    ],
    "line": [
      "Qh6+",
      "Kg8",
      "Qg7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-24",
    "goal": "win",
    "side": "b",
    "fen": "3qk2r/pp2bppp/2n3b1/1BP1p3/3pP3/P4N2/1PQ2PPP/R3K2R b KQk - 2 17",
    "move": 17,
    "pieces": 26,
    "solutions": [
      "Qa5+"
    ],
    "line": [
      "Qa5+",
      "Nd2",
      "Qxb5"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-25",
    "goal": "mate2",
    "side": "b",
    "fen": "rn3rk1/p4ppp/2p4q/1p1pP3/3P1n2/1B3NNP/PP1Q1P1K/R6R b - - 0 20",
    "move": 20,
    "pieces": 26,
    "solutions": [
      "Qxh3+"
    ],
    "line": [
      "Qxh3+",
      "Kg1",
      "Qg2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-26",
    "goal": "win",
    "side": "b",
    "fen": "r1b1k2r/5pbp/p1n1p1p1/1pN5/5qP1/2PP1N1P/PP4B1/R2Q1RK1 b kq - 1 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Qe3+"
    ],
    "line": [
      "Qe3+",
      "Kh2",
      "Qxc5"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-27",
    "goal": "mate2",
    "side": "b",
    "fen": "2r2rk1/p2b1ppp/2p1p3/3pN3/P2Nn1Pq/2P1PP2/1P2K2P/R2Q3R b - - 2 17",
    "move": 17,
    "pieces": 26,
    "solutions": [
      "Qf2+"
    ],
    "line": [
      "Qf2+",
      "Kd3",
      "Nc5#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-28",
    "goal": "win",
    "side": "w",
    "fen": "rnb4r/p1p2kbp/1p1p1pp1/3N4/3P1PQ1/5NK1/PPP1q1PP/R6R w - - 6 16",
    "move": 16,
    "pieces": 27,
    "solutions": [
      "Ng5+"
    ],
    "line": [
      "Ng5+",
      "fxg5",
      "Qxe2"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-29",
    "goal": "mate2",
    "side": "b",
    "fen": "r3kr2/2p1bpp1/p2p1n2/1p3Q1p/4P1q1/1B2R3/PPP2PPP/R1B3K1 b q - 4 16",
    "move": 16,
    "pieces": 26,
    "solutions": [
      "Qd1+"
    ],
    "line": [
      "Qd1+",
      "Re1",
      "Qxe1#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-30",
    "goal": "win",
    "side": "w",
    "fen": "r4rk1/1p1b2pp/pq2pb2/3pNn2/1P1n4/P7/1B1QBPPP/RN1R2K1 w - - 0 16",
    "move": 16,
    "pieces": 27,
    "solutions": [
      "Nxd7"
    ],
    "line": [
      "Nxd7",
      "Nxe2+",
      "Qxe2"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-31",
    "goal": "mate2",
    "side": "w",
    "fen": "2rq1rk1/pb2bpp1/1p2p2p/4N3/3PNn2/P2Q4/1P3PPP/1B1R1RK1 w - - 0 22",
    "move": 22,
    "pieces": 26,
    "solutions": [
      "Nf6+"
    ],
    "line": [
      "Nf6+",
      "gxf6",
      "Qh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-32",
    "goal": "win",
    "side": "w",
    "fen": "1k1r3r/pp2nppp/1q3n2/1Npp3b/5P2/3P2PB/PPP4P/R1B1QRK1 w - - 7 16",
    "move": 16,
    "pieces": 28,
    "solutions": [
      "Qe5+"
    ],
    "line": [
      "Qe5+",
      "Ka8",
      "Qxe7"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-33",
    "goal": "mate2",
    "side": "w",
    "fen": "r1bqr1k1/pp3p1p/2n1p1pb/3nP1N1/3P4/8/PPBN1QPP/R4RK1 w - - 0 19",
    "move": 19,
    "pieces": 27,
    "solutions": [
      "Qxf7+"
    ],
    "line": [
      "Qxf7+",
      "Kh8",
      "Qxh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-34",
    "goal": "win",
    "side": "w",
    "fen": "1knr1b1r/p1pb1p2/2p2q2/1P1pp1p1/Q6p/2PP1NP1/P3PPBP/1R3RK1 w - - 0 17",
    "move": 17,
    "pieces": 29,
    "solutions": [
      "bxc6+"
    ],
    "line": [
      "bxc6+",
      "Ka8",
      "cxd7"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-35",
    "goal": "mate2",
    "side": "w",
    "fen": "r2q1rk1/ppp2pp1/2n1bn2/6p1/2NbN2Q/3B4/PPP2PPP/R4RK1 w - - 0 15",
    "move": 15,
    "pieces": 27,
    "solutions": [
      "Nxf6+"
    ],
    "line": [
      "Nxf6+",
      "gxf6",
      "Qh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-36",
    "goal": "win",
    "side": "w",
    "fen": "r4rk1/pb1p1ppp/3q1b2/np1B4/8/2P2P1N/PP4PP/RN1Q1R1K w - - 1 16",
    "move": 16,
    "pieces": 26,
    "solutions": [
      "Bxf7+"
    ],
    "line": [
      "Bxf7+",
      "Rxf7",
      "Qxd6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-37",
    "goal": "mate2",
    "side": "w",
    "fen": "r1b2rk1/2bqnpp1/p2p3p/1p1Pp1N1/4N3/BP1Q3P/P1P2PP1/R4RK1 w - - 0 19",
    "move": 19,
    "pieces": 28,
    "solutions": [
      "Nf6+"
    ],
    "line": [
      "Nf6+",
      "gxf6",
      "Qh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-38",
    "goal": "win",
    "side": "b",
    "fen": "2rqr1k1/3b1pbp/1B1p2p1/p2P4/Np2n3/1Q3N1P/PP3PP1/3RR1K1 b - - 5 21",
    "move": 21,
    "pieces": 26,
    "solutions": [
      "Bxa4"
    ],
    "line": [
      "Bxa4",
      "Bxd8",
      "Bxb3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-39",
    "goal": "mate2",
    "side": "w",
    "fen": "r2r1bk1/pbq2p1p/1pn3pQ/4p3/4N2P/2PB4/PBP2PP1/R2R2K1 w - - 1 22",
    "move": 22,
    "pieces": 26,
    "solutions": [
      "Nf6+"
    ],
    "line": [
      "Nf6+",
      "Kh8",
      "Qxh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-40",
    "goal": "win",
    "side": "b",
    "fen": "2rqk2r/3nppb1/1p1p2p1/p1pPn1Bp/P1P4P/2NP2PB/1P1Q1P2/R4RK1 b k - 1 16",
    "move": 16,
    "pieces": 30,
    "solutions": [
      "Nf3+"
    ],
    "line": [
      "Nf3+",
      "Kg2",
      "Nxd2"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-41",
    "goal": "mate2",
    "side": "w",
    "fen": "2kr1bqr/pp1np3/2p2n2/8/Q2P2pp/2P3B1/PP2BPPP/R3R1K1 w - - 0 19",
    "move": 19,
    "pieces": 26,
    "solutions": [
      "Qxc6+"
    ],
    "line": [
      "Qxc6+",
      "bxc6",
      "Ba6#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-42",
    "goal": "win",
    "side": "b",
    "fen": "3r1b1r/p1k1qppp/3p1n2/NBp1n3/8/P1B1PP1P/1PPQ1P2/R3K2R b KQ - 0 15",
    "move": 15,
    "pieces": 27,
    "solutions": [
      "Nxf3+"
    ],
    "line": [
      "Nxf3+",
      "Ke2",
      "Nxd2"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-43",
    "goal": "mate2",
    "side": "b",
    "fen": "1r3rk1/ppp2ppp/3p2q1/3Pp3/2P1Pn2/4QN1b/PP1N2PP/2R1RB1K b - - 6 18",
    "move": 18,
    "pieces": 28,
    "solutions": [
      "Bxg2+"
    ],
    "line": [
      "Bxg2+",
      "Bxg2",
      "Qxg2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-44",
    "goal": "win",
    "side": "b",
    "fen": "r2q1k1r/1p2bppp/1P2b1n1/pBP1p3/Pn2P3/BN6/5PPP/RN1Q1RK1 b - - 4 16",
    "move": 16,
    "pieces": 29,
    "solutions": [
      "Qxd1"
    ],
    "line": [
      "Qxd1",
      "Rxd1",
      "Bxb3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-45",
    "goal": "mate2",
    "side": "w",
    "fen": "r2q1rk1/2bpnpp1/4p2p/p1PbP3/1p1PN3/3Q4/5PPP/RBB1K2R w KQ - 4 19",
    "move": 19,
    "pieces": 27,
    "solutions": [
      "Nf6+"
    ],
    "line": [
      "Nf6+",
      "gxf6",
      "Qh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-46",
    "goal": "win",
    "side": "b",
    "fen": "1r1qr1k1/1p3ppp/p1p1bn2/6B1/1bpPNN2/6QP/PPP2PP1/2KR3R b - - 1 16",
    "move": 16,
    "pieces": 28,
    "solutions": [
      "Nxe4"
    ],
    "line": [
      "Nxe4",
      "Bxd8",
      "Nxg3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-47",
    "goal": "mate2",
    "side": "w",
    "fen": "r1b1r1k1/2q2pp1/p1N1pb1p/3p4/2pP4/2P5/PPQ2PPP/1BR2RK1 w - - 0 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Qh7+"
    ],
    "line": [
      "Qh7+",
      "Kf8",
      "Qh8#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-48",
    "goal": "win",
    "side": "b",
    "fen": "r3k1nr/p3q2p/2p1p1p1/3p1p2/Nn1P4/1PQ1P3/1BP2PPP/2KR3R b kq - 3 16",
    "move": 16,
    "pieces": 26,
    "solutions": [
      "Na2+"
    ],
    "line": [
      "Na2+",
      "Kd2",
      "Nxc3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-49",
    "goal": "mate2",
    "side": "w",
    "fen": "r1brn2k/1pq2Qpp/p3p1n1/3pP1b1/P1pP2N1/2N4P/BPP3P1/R4RK1 w - - 0 21",
    "move": 21,
    "pieces": 29,
    "solutions": [
      "Qf8+"
    ],
    "line": [
      "Qf8+",
      "Nxf8",
      "Rxf8#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-50",
    "goal": "win",
    "side": "w",
    "fen": "r4rk1/ppb2ppp/4b3/4n2q/5pN1/2P4P/PPB2PPN/R2Q1RK1 w - - 0 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Nf6+"
    ],
    "line": [
      "Nf6+",
      "gxf6",
      "Qxh5"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-51",
    "goal": "mate2",
    "side": "w",
    "fen": "r6k/ppp2r1p/2npqp1B/2b1pN2/4PpQ1/3P4/PPP2PPP/R4RK1 w - - 2 17",
    "move": 17,
    "pieces": 28,
    "solutions": [
      "Bg7+"
    ],
    "line": [
      "Bg7+",
      "Rxg7",
      "Qxg7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-52",
    "goal": "win",
    "side": "b",
    "fen": "r3qbk1/p4ppp/1p3n2/2ppBN2/3Pn3/2PB1Q2/PP3PPP/4RK2 b - - 6 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Nd2+"
    ],
    "line": [
      "Nd2+",
      "Ke2",
      "Nxf3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-53",
    "goal": "mate2",
    "side": "w",
    "fen": "1r1qr1k1/2nb1pp1/p2p1b1p/2pP4/2P5/P2Q1N2/2B2PPP/RN2R1K1 w - - 0 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Qh7+"
    ],
    "line": [
      "Qh7+",
      "Kf8",
      "Qh8#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-54",
    "goal": "win",
    "side": "b",
    "fen": "r4rk1/1b3pbp/p3p1p1/1p1qn3/4B3/N1P5/PP3PPP/R1BQR1K1 b - - 4 16",
    "move": 16,
    "pieces": 26,
    "solutions": [
      "Qxd1"
    ],
    "line": [
      "Qxd1",
      "Rxd1",
      "Bxe4"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-55",
    "goal": "mate2",
    "side": "w",
    "fen": "r1br1k2/p4pp1/1p1b1qn1/2p1pN1R/2PpP3/3P1PN1/PP3KBQ/7R w - - 10 25",
    "move": 25,
    "pieces": 27,
    "solutions": [
      "Rh8+"
    ],
    "line": [
      "Rh8+",
      "Nxh8",
      "Qxh8#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-56",
    "goal": "win",
    "side": "w",
    "fen": "3r1rk1/1b2bppp/p1q1pn2/1p6/4N3/P2pBB1P/1PPQ1PP1/2RR2K1 w - - 0 19",
    "move": 19,
    "pieces": 27,
    "solutions": [
      "Nxf6+"
    ],
    "line": [
      "Nxf6+",
      "Bxf6",
      "Bxc6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-57",
    "goal": "mate2",
    "side": "b",
    "fen": "3r1r2/pp2ppkp/n1p1b1p1/q6P/4N3/3B1N2/PPPQ1PP1/1K1R3R b - - 0 16",
    "move": 16,
    "pieces": 26,
    "solutions": [
      "Qxa2+"
    ],
    "line": [
      "Qxa2+",
      "Kc1",
      "Qa1#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-58",
    "goal": "win",
    "side": "b",
    "fen": "rn5r/pp1kq2b/2p1pn1R/3p2p1/Q2P2P1/2P1PP2/PPBN4/R3K1N1 b Q - 1 16",
    "move": 16,
    "pieces": 27,
    "solutions": [
      "Bxc2"
    ],
    "line": [
      "Bxc2",
      "Qxc2",
      "Rxh6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-59",
    "goal": "mate2",
    "side": "b",
    "fen": "rn2k2r/1p4p1/p2qppP1/3p3p/2nP3P/1PNQ1P2/P1P1N3/2KRR3 b kq - 0 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Qa3+"
    ],
    "line": [
      "Qa3+",
      "Kb1",
      "Qb2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-60",
    "goal": "win",
    "side": "b",
    "fen": "r4rk1/p1q2ppp/3bpn2/2p1n3/2P2B2/P2B1N2/1PQ2PPP/3RR1K1 b - - 5 18",
    "move": 18,
    "pieces": 26,
    "solutions": [
      "Nxf3+"
    ],
    "line": [
      "Nxf3+",
      "gxf3",
      "Bxf4"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-61",
    "goal": "mate2",
    "side": "b",
    "fen": "rn1qn1k1/2p3pp/1p1p4/p1bPp2r/2P5/P1N2PN1/1P4PP/1RBQ1R1K b - - 3 15",
    "move": 15,
    "pieces": 28,
    "solutions": [
      "Rxh2+"
    ],
    "line": [
      "Rxh2+",
      "Kxh2",
      "Qh4#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-62",
    "goal": "win",
    "side": "w",
    "fen": "2r1k1nr/p1q2ppp/b3p3/3pP3/1bpN4/4BN2/P4PPP/2RQR1K1 w k - 4 17",
    "move": 17,
    "pieces": 26,
    "solutions": [
      "Qa4+"
    ],
    "line": [
      "Qa4+",
      "Kf8",
      "Qxa6"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-63",
    "goal": "mate2",
    "side": "w",
    "fen": "r2qr1k1/1b1n1p1p/4p1p1/p3b1N1/1p3Q2/P2PN2P/B1P2PP1/1R1R2K1 w - - 2 21",
    "move": 21,
    "pieces": 26,
    "solutions": [
      "Qxf7+"
    ],
    "line": [
      "Qxf7+",
      "Kh8",
      "Qxh7#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-64",
    "goal": "win",
    "side": "w",
    "fen": "r2q1k2/pbp2p1R/np2p1p1/1N1p1nb1/Q2P1B2/2P2PP1/PP2P1B1/2K5 w - - 0 17",
    "move": 17,
    "pieces": 27,
    "solutions": [
      "Rh8+"
    ],
    "line": [
      "Rh8+",
      "Kg7",
      "Rxd8"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-65",
    "goal": "mate2",
    "side": "b",
    "fen": "r1b4r/ppp1k2p/8/2qpPppQ/4n3/4P3/PP3PPP/1KR2BNR b - - 3 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Nd2+"
    ],
    "line": [
      "Nd2+",
      "Ka1",
      "Qxc1#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-66",
    "goal": "win",
    "side": "b",
    "fen": "r4rk1/pbp1n1pp/1pq3n1/4Pp2/3N1P2/2P1N1P1/PP2B2P/R2Q1RK1 b - - 0 17",
    "move": 17,
    "pieces": 27,
    "solutions": [
      "Qh1+"
    ],
    "line": [
      "Qh1+",
      "Kf2",
      "Qxf1+"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-67",
    "goal": "mate2",
    "side": "b",
    "fen": "rn2k1nr/4ppb1/1q1p2P1/2pP3p/p3P2P/1p2B2R/PPPQN1P1/1K1R1B2 b kq - 0 16",
    "move": 16,
    "pieces": 29,
    "solutions": [
      "bxa2+"
    ],
    "line": [
      "bxa2+",
      "Ka1",
      "Qxb2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-68",
    "goal": "win",
    "side": "b",
    "fen": "r2q2k1/ppp2p1p/2pbr1p1/8/4Pn2/2QPNN2/PPP2PPP/3R1RK1 b - - 7 17",
    "move": 17,
    "pieces": 27,
    "solutions": [
      "Ne2+"
    ],
    "line": [
      "Ne2+",
      "Kh1",
      "Nxc3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-69",
    "goal": "mate2",
    "side": "b",
    "fen": "r1b1k2r/pp3pp1/2p5/2b1p3/2P1P1p1/3B2qP/PPQ1N1P1/R1B2R1K b kq - 1 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Rxh3+"
    ],
    "line": [
      "Rxh3+",
      "gxh3",
      "Qxh3#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-70",
    "goal": "win",
    "side": "w",
    "fen": "rn1k1r2/pp2b1Np/1qp3b1/8/1n4P1/3P1Q1P/PPP2P2/RNB1R1K1 w - - 1 15",
    "move": 15,
    "pieces": 26,
    "solutions": [
      "Ne6+"
    ],
    "line": [
      "Ne6+",
      "Ke8",
      "Nxf8"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-71",
    "goal": "mate2",
    "side": "b",
    "fen": "r1b2r1k/1ppnN1pp/p7/8/1PP1Pqn1/P5P1/1B3P1P/R2QRBK1 b - - 0 20",
    "move": 20,
    "pieces": 26,
    "solutions": [
      "Qxf2+"
    ],
    "line": [
      "Qxf2+",
      "Kh1",
      "Qxh2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-72",
    "goal": "win",
    "side": "w",
    "fen": "r3kb1r/pp1bppp1/3p3p/8/1qBQPn1B/2N5/PPP3PP/R3K1R1 w Qkq - 2 15",
    "move": 15,
    "pieces": 27,
    "solutions": [
      "Bxf7+"
    ],
    "line": [
      "Bxf7+",
      "Kxf7",
      "Qxb4"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-73",
    "goal": "mate2",
    "side": "b",
    "fen": "2kr4/pbp2p2/1p1p2pr/3Pn1q1/PPP1P3/1NN3Pp/4B3/R2Q1RK1 b - - 0 21",
    "move": 21,
    "pieces": 26,
    "solutions": [
      "Qxg3+"
    ],
    "line": [
      "Qxg3+",
      "Kh1",
      "Qg2#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-74",
    "goal": "win",
    "side": "b",
    "fen": "r4rk1/qb1p1p2/2p2pnQ/1pPPp2N/1p2P2P/P1N2P2/6P1/2KR1B1R b - - 0 20",
    "move": 20,
    "pieces": 27,
    "solutions": [
      "Qxa3+"
    ],
    "line": [
      "Qxa3+",
      "Kc2",
      "bxc3"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-75",
    "goal": "mate2",
    "side": "b",
    "fen": "2kr3r/pp2b2p/2n2pp1/q2p1b2/2pP2B1/2P3P1/PP1N1PP1/2KQR1NR b - - 2 17",
    "move": 17,
    "pieces": 28,
    "solutions": [
      "Qxc3+"
    ],
    "line": [
      "Qxc3+",
      "bxc3",
      "Ba3#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-76",
    "goal": "win",
    "side": "b",
    "fen": "r1brn1k1/3q1p1p/p2p1Pp1/4p1P1/1p1PP2P/PQ1P1R2/BP2N1K1/1R6 b - - 3 29",
    "move": 29,
    "pieces": 27,
    "solutions": [
      "Qg4+"
    ],
    "line": [
      "Qg4+",
      "Rg3",
      "Qxg3+"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-77",
    "goal": "mate2",
    "side": "b",
    "fen": "r1b2rk1/ppq2pp1/2p1p2p/6N1/2PP2n1/2N5/PP2BPPP/2QRR1K1 b - - 0 17",
    "move": 17,
    "pieces": 27,
    "solutions": [
      "Qxh2+"
    ],
    "line": [
      "Qxh2+",
      "Kf1",
      "Qh1#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-78",
    "goal": "win",
    "side": "w",
    "fen": "r3r1k1/pR1bbpp1/3p1n1p/2p1p3/2P1P2B/2PQ1N2/q3BPPP/5RK1 w - - 1 16",
    "move": 16,
    "pieces": 27,
    "solutions": [
      "Bxf6"
    ],
    "line": [
      "Bxf6",
      "Bxf6",
      "Rxd7"
    ],
    "title": "Выигрыш фигуры"
  },
  {
    "id": "fb-79",
    "goal": "mate2",
    "side": "b",
    "fen": "r3brk1/ppp3pp/4pq2/n3N1b1/3PN3/2P5/PPQBR1PP/R6K b - - 5 23",
    "move": 23,
    "pieces": 26,
    "solutions": [
      "Qf1+"
    ],
    "line": [
      "Qf1+",
      "Rxf1",
      "Rxf1#"
    ],
    "title": "Мат в 2 хода"
  },
  {
    "id": "fb-80",
    "goal": "win",
    "side": "b",
    "fen": "r5k1/1pqrbppp/4pn2/p1p3B1/P1PPN3/5Q1P/1P1R1PP1/3R2K1 b - - 1 20",
    "move": 20,
    "pieces": 26,
    "solutions": [
      "Nxe4"
    ],
    "line": [
      "Nxe4",
      "Qxe4",
      "Bxg5"
    ],
    "title": "Выигрыш фигуры"
  }
];
