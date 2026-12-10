// soft creature pieces, drawn inline so the colors follow the side

const BODY =
  'style="fill:currentColor;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round"';
const INK = 'style="fill:var(--ink)"';
const BLUSH = 'style="fill:#e58fb8;opacity:.55"';

// eyes and blush around a center point
function face(cx, cy, g) {
  return (
    `<circle cx="${cx - g}" cy="${cy}" r="1.3" ${INK}/>` +
    `<circle cx="${cx + g}" cy="${cy}" r="1.3" ${INK}/>` +
    `<circle cx="${cx - g - 2.6}" cy="${cy + 3}" r="1.5" ${BLUSH}/>` +
    `<circle cx="${cx + g + 2.6}" cy="${cy + 3}" r="1.5" ${BLUSH}/>`
  );
}

const SHAPES = {
  p: `<circle cx="20" cy="15" r="7" ${BODY}/><rect x="12" y="22" width="16" height="10" rx="4" ${BODY}/>${face(20, 15, 3)}`,
  r: `<rect x="11" y="9" width="5" height="6" rx="1" ${BODY}/><rect x="17.5" y="9" width="5" height="6" rx="1" ${BODY}/><rect x="24" y="9" width="5" height="6" rx="1" ${BODY}/><rect x="10" y="14" width="20" height="18" rx="3" ${BODY}/>${face(20, 23, 4)}`,
  n: `<path d="M12 32 L12 22 C12 15 15 12 17 9 L15 5 L22 8 C28 10 29 18 28 32 Z" ${BODY}/>${face(20, 21, 3.5)}`,
  b: `<path d="M20 5 C27 12 28 22 20 30 C12 22 13 12 20 5 Z" ${BODY}/><rect x="12" y="30" width="16" height="5" rx="2.5" ${BODY}/>${face(20, 19, 3.5)}`,
  q: `<circle cx="14" cy="6" r="1.8" ${BODY}/><circle cx="20" cy="4" r="1.8" ${BODY}/><circle cx="26" cy="6" r="1.8" ${BODY}/><circle cx="20" cy="14" r="6" ${BODY}/><ellipse cx="20" cy="25" rx="11" ry="8" ${BODY}/>${face(20, 25, 4.5)}`,
  k: `<path d="M20 4 V11 M16.5 7.5 H23.5" style="stroke:var(--ink);stroke-width:2;stroke-linecap:round"/><rect x="10" y="16" width="20" height="16" rx="7" ${BODY}/>${face(20, 24, 4)}`,
};

const NAMES = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};
const FILES = "abcdefgh";

// word banks for the lines
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const ADJ = [
  "soft",
  "slow",
  "pale",
  "tender",
  "quiet",
  "mossy",
  "silver",
  "patient",
  "dusty",
  "warm",
  "hushed",
  "gentle",
  "blue",
  "paper",
  "glass",
  "faint",
];
const NOUN = [
  "light",
  "thread",
  "moss",
  "moon",
  "wire",
  "rain",
  "breath",
  "lantern",
  "ember",
  "tide",
  "clover",
  "fog",
  "ink",
  "snow",
  "bell",
  "ash",
];
const VERB = [
  "leans in",
  "keeps still",
  "hums low",
  "turns toward the window",
  "lifts one hand",
  "listens",
  "sways a little",
  "waits by the door",
  "tilts its head",
  "remembers something",
  "takes a breath",
  "lets go slowly",
];

// lines describe the piece, not the square. the move list shows where it went.
const LINE = {
  p: () =>
    pick([
      `the ${pick(ADJ)} pawn takes one careful step forward`,
      `a pawn leans ahead, ${pick(ADJ)}, and ${pick(VERB)}`,
      "one small step, like the first word of a sentence",
    ]),
  n: () =>
    pick([
      `the horse jumps over the others, landing soft as ${pick(NOUN)}`,
      `a horse made of ${pick(NOUN)} leaps across the ${pick(NOUN)}`,
      "the horse bends its knees and springs over the line",
    ]),
  b: () =>
    pick([
      `the bishop slides along a ${pick(ADJ)} diagonal`,
      `the bishop walks a path of ${pick(NOUN)}, patient and sure`,
    ]),
  r: () =>
    pick([
      `the rook runs straight, a line of ${pick(NOUN)} drawn across the board`,
      `the rook keeps to its ${pick(ADJ)} road, row and file`,
    ]),
  q: () =>
    pick([
      `the queen moves, ${pick(ADJ)} and certain, across the board`,
      `the queen glides like ${pick(NOUN)} over water`,
    ]),
  k: () =>
    pick([
      `the king ${pick(VERB)}, one careful step`,
      `the king steps aside and ${pick(VERB)}`,
    ]),
};
const CASTLE = () => "two pieces keep each other warm";
const PROMO = () => "a pawn crosses over and is crowned, quietly";
const CAPTURE = (m) =>
  pick([
    `the ${NAMES[m.captured]}, ${pick(ADJ)}, is carried away`,
    `a ${pick(NOUN)} goes quiet`,
    "the board is a little lighter now",
    `the ${NAMES[m.captured]} lets go of its square`,
  ]);
const CHECK = () =>
  pick([
    `the king feels the cold of ${pick(NOUN)}`,
    `a ${pick(NOUN)} runs along the king's edge`,
    "the king is watched, and knows it",
  ]);
const MATE = () => `and the ${pick(NOUN)} comes to rest, at last`;
const DRAW = () => "the board rests, and nothing is lost";
const side = (c) => (c === "w" ? "white" : "black");
const LOSE = (s) => `${s} sets down the crown, and ${pick(VERB)}`;
const WIN = (s) => `${s} carries the game home, softly`;
const resignText = (l, w) =>
  `${l} resigned. ${w} wins, and the poem is finished.`;

// game state
let game = new Chess();
let selected = null;
let targets = [];
let lastMove = null;
let poem = [];
let fresh = 0;
let over = false;
let resultText = "";
let history = [];

// network state. myColor is set only when a room is in use.
const ROOM = "poetic-chess-";
const CODES = "abcdefghjkmnpqrstuvwxyz23456789";
let peer = null;
let conn = null;
let myColor = null;
let roomCode = "";

function online() {
  return !!(conn && conn.open);
}

function setNet(text) {
  document.getElementById("netinfo").textContent = text;
}

function send(obj) {
  if (online()) conn.send(obj);
}

function newRoomCode() {
  let c = "";
  for (let i = 0; i < 5; i++)
    c += CODES[Math.floor(Math.random() * CODES.length)];
  return c;
}

function hostRoom() {
  if (peer) peer.destroy();
  roomCode = newRoomCode();
  peer = new Peer(ROOM + roomCode);
  myColor = "w";
  setNet(`room ${roomCode}. waiting for a friend to join.`);
  peer.on("connection", (c) => attach(c, true));
  peer.on("error", (err) => setNet(`could not start room: ${err.type}`));
}

function joinRoom(code) {
  code = code.trim().toLowerCase();
  if (!code) return;
  if (peer) peer.destroy();
  peer = new Peer();
  peer.on("open", () => {
    myColor = "b";
    attach(peer.connect(ROOM + code, { reliable: true }), false);
    setNet(`joining room ${code}`);
  });
  peer.on("error", (err) => setNet(`could not join: ${err.type}`));
}

function attach(c, isHost) {
  conn = c;
  c.on("open", () => {
    setNet(
      isHost
        ? `room ${roomCode} connected. you are white.`
        : "connected. you are black.",
    );
    if (isHost)
      send({ type: "sync", fen: game.fen(), poem, over, resultText, history });
  });
  c.on("data", handle);
  c.on("close", () => {
    conn = null;
    myColor = null;
    setNet("your friend left. back to a local game.");
    renderAll();
  });
}

// apply a message from the other player
function handle(msg) {
  if (msg.type === "move") {
    if (!applyMove(msg.from, msg.to)) return;
    addLines(msg.lines);
  } else if (msg.type === "resign") {
    over = true;
    resultText = resignText(msg.loser, msg.winner);
    addLines(msg.lines);
  } else if (msg.type === "new") {
    resetState();
  } else if (msg.type === "sync") {
    game = new Chess(msg.fen);
    poem = msg.poem;
    over = msg.over;
    resultText = msg.resultText;
    history = msg.history || [];
    lastMove = null;
    selected = null;
    targets = [];
    fresh = poem.length;
  }
  renderAll();
}

function renderBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const name = FILES[c] + (8 - r);
      const p = game.get(name);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sq" + ((r + c) % 2 ? " dk" : "");
      if (lastMove && (lastMove.from === name || lastMove.to === name))
        btn.classList.add("last");
      if (selected === name) btn.classList.add("sel");
      const t = targets.find((x) => x.to === name);
      if (t)
        btn.classList.add(
          t.captured || t.flags.includes("e") ? "capture" : "target",
        );
      btn.setAttribute(
        "aria-label",
        name +
          (p
            ? ` ${p.color === "w" ? "white" : "black"} ${NAMES[p.type]}`
            : " empty"),
      );
      if (p)
        btn.innerHTML = `<svg class="piece ${p.color === "w" ? "w" : "b"}" viewBox="0 0 40 40" aria-hidden="true">${SHAPES[p.type]}</svg>`;
      btn.addEventListener("click", () => onSquare(name));
      board.appendChild(btn);
    }
  }
}

function renderStatus() {
  const who = game.turn() === "w" ? "white" : "black";
  let text;
  if (resultText) text = resultText;
  else if (game.in_checkmate())
    text = `checkmate. ${game.turn() === "w" ? "black" : "white"} wins, and the poem is finished.`;
  else if (
    game.in_stalemate() ||
    game.in_draw() ||
    game.in_threefold_repetition()
  )
    text = "a quiet draw. the poem is finished.";
  else if (game.in_check()) text = `${who} to move. the king is watched.`;
  else text = `${who} to move.`;
  if (online() && !isOver())
    text +=
      game.turn() === myColor ? " your move." : " waiting for your friend.";
  document.getElementById("status").textContent = text;
  const done = isOver();
  document.getElementById("ptitle").textContent = done
    ? "the poem"
    : "the poem, so far";
  document.getElementById("resign").disabled = done;
}

function renderPoem() {
  const el = document.getElementById("poem");
  el.innerHTML = "";
  if (!poem.length) {
    el.innerHTML = '<p class="empty">no lines yet. make a move.</p>';
    return;
  }
  for (let i = 0; i < poem.length; i += 4) {
    const stanza = document.createElement("div");
    stanza.className = "stanza";
    poem.slice(i, i + 4).forEach((text, j) => {
      const span = document.createElement("span");
      span.className = "line" + (i + j >= fresh ? " new" : "");
      span.textContent = text;
      stanza.appendChild(span);
    });
    el.appendChild(stanza);
  }
}

function renderMoves() {
  const list = document.getElementById("moves");
  const last = document.getElementById("lastmove");
  list.innerHTML = "";
  if (!history.length) {
    list.innerHTML = '<span class="empty">no moves yet</span>';
    last.textContent = "";
    return;
  }
  history.forEach((san, i) => {
    if (i % 2 === 0) {
      const num = document.createElement("span");
      num.className = "num";
      num.textContent = `${i / 2 + 1}.`;
      list.appendChild(num);
    }
    const mv = document.createElement("span");
    mv.className = "mv" + (i === history.length - 1 ? " last" : "");
    mv.textContent = san;
    list.appendChild(mv);
  });
  last.textContent = `last move: ${history[history.length - 1]}`;
  list.querySelector(".last").scrollIntoView({ block: "nearest" });
}

function renderAll() {
  renderBoard();
  renderStatus();
  renderPoem();
  renderMoves();
}

function isOver() {
  return over || game.game_over();
}

function addLines(lines) {
  fresh = poem.length;
  poem.push(...lines);
}

function onSquare(name) {
  if (isOver()) return;
  if (online() && game.turn() !== myColor) return;
  const p = game.get(name);
  const mine = p && p.color === game.turn();
  if (selected) {
    const t = targets.find((x) => x.to === name);
    if (t) {
      play(selected, name);
      return;
    }
  }
  if (mine) {
    selected = name;
    targets = game.moves({ square: name, verbose: true });
  } else {
    selected = null;
    targets = [];
  }
  renderBoard();
  renderStatus();
}

// move on the board only. returns the move, or null if it was not legal.
function applyMove(from, to) {
  const piece = game.get(from);
  const promo = piece && piece.type === "p" && (to[1] === "8" || to[1] === "1");
  const m = game.move({ from, to, promotion: promo ? "q" : undefined });
  if (!m) return null;
  selected = null;
  targets = [];
  lastMove = m;
  history.push(m.san);
  if (game.in_checkmate()) {
    over = true;
    resultText = `checkmate. ${side(m.color)} wins, and the poem is finished.`;
  }
  return m;
}

// lines are made by the player who moves, then sent along, so both poems match.
function buildLines(m) {
  const out = [LINE[m.piece](m)];
  if (m.flags.includes("k") || m.flags.includes("q")) out.push(CASTLE());
  if (m.flags.includes("p")) out.push(PROMO());
  if (m.captured) out.push(CAPTURE(m));
  if (game.in_checkmate()) {
    out.push(MATE());
    out.push(LOSE(side(game.turn())));
    out.push(WIN(side(m.color)));
  } else if (game.in_check()) out.push(CHECK());
  else if (
    game.in_stalemate() ||
    game.in_draw() ||
    game.in_threefold_repetition()
  )
    out.push(DRAW());
  return out;
}

function play(from, to) {
  if (online() && game.turn() !== myColor) return;
  const m = applyMove(from, to);
  if (!m) return;
  const lines = buildLines(m);
  addLines(lines);
  send({ type: "move", from, to, lines });
  renderAll();
}

function resign() {
  if (isOver()) return;
  const loser = online() ? myColor : game.turn();
  const winner = loser === "w" ? "b" : "w";
  over = true;
  selected = null;
  targets = [];
  resultText = resignText(side(loser), side(winner));
  const lines = [LOSE(side(loser)), WIN(side(winner))];
  addLines(lines);
  send({ type: "resign", loser: side(loser), winner: side(winner), lines });
  renderAll();
}

function resetState() {
  game = new Chess();
  selected = null;
  targets = [];
  lastMove = null;
  poem = [];
  fresh = 0;
  over = false;
  resultText = "";
  history = [];
}

function newGame() {
  resetState();
  send({ type: "new" });
  renderAll();
}

document.getElementById("new").addEventListener("click", newGame);
document.getElementById("resign").addEventListener("click", resign);
document.getElementById("host").addEventListener("click", hostRoom);
document
  .getElementById("join")
  .addEventListener("click", () =>
    joinRoom(document.getElementById("code").value),
  );

document.getElementById("copy").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  if (!poem.length) return;
  const when = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const n = history.length;
  const moves = `${n} ${n === 1 ? "move" : "moves"}`;
  const head = ["poetic chess", when, moves];
  if (resultText) head.push(resultText);
  const text = [head.join("\n")];
  for (let i = 0; i < poem.length; i += 4)
    text.push(poem.slice(i, i + 4).join("\n"));
  try {
    await navigator.clipboard.writeText(text.join("\n\n"));
    btn.textContent = "copied";
  } catch (err) {
    btn.textContent = "copy failed";
  }
  setTimeout(() => {
    btn.textContent = "copy poem";
  }, 1600);
});

document.getElementById("max").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const on = document.querySelector(".wrap").classList.toggle("max");
  btn.textContent = on ? "restore board" : "maximize board";
  btn.setAttribute("aria-pressed", String(on));
});

resetState();
renderAll();
