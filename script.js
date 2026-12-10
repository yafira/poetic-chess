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

// temperature: which words the lines reach for
const TONE = {
  warm: {
    adj: ["warm", "golden", "sleepy", "close", "honeyed", "candlelit"],
    noun: ["ember", "honey", "lantern", "velvet", "candle", "bread", "blanket", "kettle"],
  },
  neutral: {
    adj: [
      "soft", "slow", "pale", "tender", "quiet", "mossy", "silver", "patient",
      "dusty", "warm", "hushed", "gentle", "blue", "paper", "glass", "faint",
    ],
    noun: [
      "light", "thread", "moss", "moon", "wire", "rain", "breath", "lantern",
      "ember", "tide", "clover", "fog", "ink", "snow", "bell", "ash",
    ],
  },
  cool: {
    adj: ["pale", "distant", "silver", "still", "glassy", "hollow", "frozen"],
    noun: ["frost", "wire", "moon", "glass", "fog", "tide", "ash", "snow", "steel"],
  },
};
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

// genres: each move is judged calm, good (a capture or check) or bad (a piece left hanging).
// tokens: {piece} {cap} {adj} {noun} {verb} {stage}
// stage is the mood word for how far the story has built. arc lines mark each new stage.
const GENRES = {
  quiet: {
    calm: [
      "the {piece} takes one careful step",
      "a {piece} leans ahead, {adj}, and {verb}",
      "the {piece} keeps to its {adj} road",
      "one small move, like a {noun} settling",
    ],
    good: [
      "the {piece} moves, {adj} and certain",
      "the {noun} rises to meet the {piece}",
    ],
    bad: [
      "the {piece} is left out in the open, and the {noun} goes still",
      "the {piece} steps somewhere it should not, {adj}",
    ],
    stage: ["", "", ""],
    arc: ["the air tightens", "the room holds its breath"],
  },
  romantic: {
    calm: [
      "the {piece} draws near, {adj} and patient",
      "the {noun} passes between them, {stage}",
      "the {piece} waits, and {verb}",
    ],
    good: [
      "the {piece} reaches across, and the {noun} answers",
      "something {adj} is claimed, and both hearts hurry",
    ],
    bad: [
      "the {piece} steps into the open, {stage}",
      "the {piece} leaves itself bare, and the {noun} holds its breath",
    ],
    stage: ["tenderly", "with longing", "without a word left unsaid"],
    arc: [
      "something begins to glow between them",
      "neither can look away now",
    ],
  },
  tragic: {
    calm: [
      "the {piece} keeps still, {adj}, as the {noun} gathers",
      "the {piece} goes on, not knowing what it carries",
    ],
    good: [
      "the {piece} takes what it can, and a {noun} is paid for it",
      "the {noun} falls, and something {adj} goes with it",
    ],
    bad: [
      "the {piece} is left hanging, and the {noun} begins to fall",
      "the {piece} walks into the dark, {stage}",
    ],
    stage: ["alone", "with nothing left to hold", "past any turning back"],
    arc: [
      "the first crack shows in the glass",
      "there is no way back now",
    ],
  },
  horror: {
    calm: [
      "the {piece} creeps closer, {adj}, and the {noun} goes still",
      "something under the {noun} is watching the {piece}",
    ],
    good: [
      "the {piece} strikes, and somewhere below the {noun} screams",
      "the {noun} whispers as the {piece} takes its due",
    ],
    bad: [
      "the {piece} walks alone into the dark, {stage}",
      "the {piece} is left exposed, and the {noun} starts to count it",
    ],
    stage: [
      "the walls are breathing now",
      "the {noun} is not alone in the room",
      "there is no one left to pray to",
    ],
    arc: [
      "the lights flicker, and do not come back",
      "the board is a grave, and the {noun} is singing over it",
    ],
  },
  heroic: {
    calm: [
      "the {piece} rides out, {adj} and unafraid",
      "the {piece} takes its place at the front, and {verb}",
    ],
    good: [
      "the {piece} strikes true, and the whole board stands to watch",
      "the {piece} charges, and the {noun} rings out like a bell",
    ],
    bad: [
      "the {piece} stumbles, and the {noun} carries it on",
      "the {piece} falls for a moment, then rises again",
    ],
    stage: ["bravely", "with the whole board watching", "to the last square"],
    arc: [
      "the banners come out, one by one",
      "the ending is already in sight",
    ],
  },
};

const CASTLE = () => "two pieces keep each other warm";
const PROMO = () => "a pawn crosses over and is crowned, quietly";
const adj = () => pick(TONE[temp].adj);
const noun = () => pick(TONE[temp].noun);
const fill = (t, ctx) =>
  t.replace(/\{(\w+)\}/g, (_, k) => {
    if (k === "adj") return adj();
    if (k === "noun") return noun();
    if (k === "verb") return pick(VERB);
    return ctx[k] ?? "";
  });
const CAPTURE = (m) =>
  pick([
    `the ${NAMES[m.captured]}, ${adj()}, is carried away`,
    `the ${noun()} goes quiet`,
    "the board is a little lighter now",
    `the ${NAMES[m.captured]} lets go of its square`,
  ]);
const CHECK = () =>
  pick([
    `the king feels the cold of ${noun()}`,
    `the ${noun()} runs along the king's edge`,
    "the king is watched, and knows it",
  ]);
const MATE = () => `and the ${noun()} comes to rest, at last`;
const DRAW = () => "the board rests, and nothing is lost";
const side = (c) => (c === "w" ? "white" : "black");
const LOSE = (s) => `${s} sets down the crown, and ${pick(VERB)}`;
const WIN = (s) => `${s} carries the game home, softly`;
const resignText = (l, w) =>
  `${l} resigned. ${w} wins, and the poem is finished.`;

// material and queen status for one side, using standard piece values
const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
function scan(color) {
  let score = 0;
  let queen = false;
  game.board().forEach((row) =>
    row.forEach((sq) => {
      if (!sq) return;
      score += (sq.color === color ? 1 : -1) * VALUE[sq.type];
      if (sq.color === color && sq.type === "q") queen = true;
    }),
  );
  return { score, queen };
}

// the genre a move gets when set to auto. it depends on how the mover's game has gone.
// down a rook or more: horror. got the queen back: romantic. lost a clear lead: tragic.
// never behind and well ahead now: heroic.
function autoGenre(color, bal, queenBack) {
  if (bal <= -5) return "horror";
  if (queenBack) return "romantic";
  if (peak[color] >= 3 && bal < 1) return "tragic";
  if (minBal[color] >= 0 && bal >= 3) return "heroic";
  return "quiet";
}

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
let temp = "neutral";
let genre = "auto";
let drama = 0;
let arcStage = 0;
let peak = { w: 0, b: 0 };
let minBal = { w: 99, b: 99 };
let queenGone = { w: false, b: false };
let justMoved = null;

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
      send({
        type: "sync",
        fen: game.fen(),
        poem,
        over,
        resultText,
        history,
        drama,
        arcStage,
        peak,
        minBal,
        queenGone,
      });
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
    drama = msg.drama || 0;
    arcStage = msg.arcStage || 0;
    peak = msg.peak || { w: 0, b: 0 };
    minBal = msg.minBal || { w: 99, b: 99 };
    queenGone = msg.queenGone || { w: false, b: false };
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
      if (t) btn.classList.add("target");
      btn.setAttribute(
        "aria-label",
        name +
          (p
            ? ` ${p.color === "w" ? "white" : "black"} ${NAMES[p.type]}`
            : " empty"),
      );
      if (p)
        btn.innerHTML = `<svg class="piece${justMoved === name ? " glow" : ""} ${p.color === "w" ? "w" : "b"}" viewBox="0 0 40 40" aria-hidden="true">${SHAPES[p.type]}</svg>`;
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
  // the eyes glow only on the render right after a move, not on every redraw
  justMoved = null;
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

// is the move good, bad or calm? a capture or check is good.
// a piece the other side can take on its new square, with no capture of ours, is bad.
// this does not count defenders, so a protected piece can still read as bad.
function judge(m) {
  if (m.captured || game.in_check()) return "good";
  const hanging = game.moves({ verbose: true }).some((x) => x.to === m.to && x.captured);
  return hanging ? "bad" : "calm";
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
  justMoved = m.to;
  history.push(m.san);
  // drama builds with each good or bad move. every three of them is a new stage.
  const j = judge(m);
  if (j !== "calm") drama++;
  const stage = Math.min(2, Math.floor(drama / 3));
  const arc = stage > arcStage ? stage : 0;
  arcStage = Math.max(arcStage, stage);
  // queen tracking: taking a queen marks its side, and that side's queen back on the board is romantic
  if (m.captured === "q") queenGone[m.color === "w" ? "b" : "w"] = true;
  const { score: bal, queen } = scan(m.color);
  peak[m.color] = Math.max(peak[m.color], bal);
  minBal[m.color] = Math.min(minBal[m.color], bal);
  const queenBack = queen && queenGone[m.color];
  if (queenBack) queenGone[m.color] = false;
  const chosen = genre === "auto" ? autoGenre(m.color, bal, queenBack) : genre;
  m.feel = { judge: j, stage, arc, genre: chosen };
  if (game.in_checkmate()) {
    over = true;
    resultText = `checkmate. ${side(m.color)} wins, and the poem is finished.`;
  }
  return m;
}

// lines are made by the player who moves, then sent along, so both poems match.
function buildLines(m) {
  const { judge: j, stage, arc } = m.feel;
  const G = GENRES[m.feel.genre];
  const ctx = {
    piece: NAMES[m.piece],
    cap: m.captured ? NAMES[m.captured] : "",
    stage: G.stage[stage],
  };
  const out = [fill(pick(G[j]), ctx)];
  if (m.flags.includes("k") || m.flags.includes("q")) out.push(CASTLE());
  if (m.flags.includes("p")) out.push(PROMO());
  if (m.captured) out.push(CAPTURE(m));
  if (arc) out.push(fill(G.arc[arc - 1], ctx));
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
  drama = 0;
  arcStage = 0;
  peak = { w: 0, b: 0 };
  minBal = { w: 99, b: 99 };
  queenGone = { w: false, b: false };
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

document.getElementById("genre").addEventListener("change", (e) => {
  genre = e.target.value;
});
document.getElementById("temp").addEventListener("change", (e) => {
  temp = e.target.value;
});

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
  btn.textContent = on ? "shrink board" : "maximize board";
  btn.setAttribute("aria-pressed", String(on));
});

resetState();
renderAll();
