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

// the story. every line is written about a named piece, so the poem follows the game.
// tokens: {a} the moving piece, {b} the piece it takes, {v} the taken piece's kind,
// {f} a piece that fell earlier, {s} the mover's side, {o} the other side,
// {loser} {winner} for a resignation, {stage} the mood word, {adj} {noun} {verb} from the word banks.
// judge: good (capture or check), bad (a piece left hanging), calm (anything else).
// drama: each good or bad move is a beat. every three beats move the story to the next stage.
const GENRES = {
  quiet: {
    quiet: [
      "{a} moves out, {adj} and careful",
      "{a} takes its turn while the {o} side watches",
      "{a} shifts, and the {s} line closes up behind it",
      "{a} steps forward, and {verb}",
      "{a} advances, thinking of the {noun}",
    ],
    capture: [
      "{a} takes {b}",
      "{b} falls to {a}",
      "{a} claims {b} from the board",
      "{b} is taken, and {a} stands where it stood",
    ],
    loss: [
      "the {o} side mourns the {v}",
      "the {v} is gone, and the board feels emptier",
      "one {v} fewer on the {o} side, and no one speaks of it",
    ],
    check: [
      "the {o} king is pressed, and {a} keeps it there",
      "{a} brings the {o} king under watch",
      "the {o} king feels the cold of {noun}",
    ],
    exposed: [
      "{a} is left out in the open, and the {o} side sees it",
      "{a} has stepped where it cannot stay",
    ],
    climax: [
      "every piece on the board is listening now",
      "the {s} and {o} sides both wait for the next move",
      "the game is at its edge, and {a} is in the middle of it",
    ],
    stage: ["", "", ""],
    arc: ["the air tightens", "the room holds its breath"],
  },
  romantic: {
    quiet: [
      "{a} draws near, {adj} and patient",
      "{a} reaches out, and the {o} side does not look away",
      "{a} waits, {verb}, as if it has something to say",
      "{a} lingers close to the {o} line",
    ],
    capture: [
      "{a} wins {b} and keeps it, like something claimed",
      "{a} reaches across and takes {b}, and both hearts hurry",
      "{b} is taken by {a}, and it is not cruelty, only longing",
    ],
    loss: [
      "the {o} side watches the {v} go and feels it in its chest",
      "the {v} is gone, and a little of the {o} side goes with it",
    ],
    check: [
      "{a} stands before the {o} king and will not step aside",
      "the {o} king is caught, and {a} cannot look away",
    ],
    exposed: [
      "{a} leaves itself bare, and the {o} side holds its breath",
      "{a} steps into the open, {stage}",
    ],
    climax: [
      "{a} and the {o} pieces are closer than they admit",
      "everything tender on the board is at stake now",
    ],
    stage: ["tenderly", "with longing", "without a word left unsaid"],
    arc: ["something begins to glow between them", "neither can look away now"],
  },
  tragic: {
    quiet: [
      "{a} keeps still, {adj}, as the {noun} gathers",
      "{a} goes on, not knowing what it carries",
      "{a} advances, and the {s} side feels the weight of it",
    ],
    capture: [
      "{a} takes what it can, and {b} is paid for it",
      "{b} falls, and something {adj} goes with it",
      "{a} takes {b}, and the win tastes of ash",
    ],
    loss: [
      "the {o} side keeps the {v} in its memory, though it is gone",
      "the {v} is lost, and the {o} side will not forget",
    ],
    check: [
      "the {o} king is cornered, and {a} knows what it costs",
      "{a} stands over the {o} king, and the {noun} falls quiet",
    ],
    exposed: [
      "{a} is left hanging, and the {noun} begins to fall",
      "{a} walks into the dark, {stage}",
    ],
    climax: [
      "the {s} side has lost too much to turn back",
      "the last pieces stand, and none of them is safe",
    ],
    stage: ["alone", "with nothing left to hold", "past any turning back"],
    arc: ["the first crack shows in the glass", "there is no way back now"],
  },
  horror: {
    quiet: [
      "{a} creeps closer, {adj}, and the {noun} goes still",
      "something under the {noun} is watching {a}",
      "{a} moves, and the board seems to lean toward it",
      "{a} slides across, and the {noun} holds its breath",
      "the {s} side hears {a} coming before it is seen",
    ],
    capture: [
      "{a} strikes, and somewhere below the {noun} screams",
      "{b} is taken, and the {noun} whispers its name",
      "{a} takes {b}, and the board is not quite the same",
      "{a} drags {b} down into the {noun}, and the {noun} keeps it",
      "{b} goes quiet, and {a} does not look back",
    ],
    loss: [
      "the {v} does not come back, and the {o} side hears it knocking",
      "the {o} side counts its losses, and the count is not finished",
      "the {v} is gone, and something in the {noun} is pleased",
      "a {v} is missing from the {o} side, and nobody says where it went",
    ],
    check: [
      "the {o} king hears footsteps behind it",
      "the {o} king is pinned, and {a} waits in the dark",
      "the {o} king turns, and the {noun} turns with it",
    ],
    exposed: [
      "{a} walks alone into the dark, {stage}",
      "{a} is left exposed, and the {noun} starts to count it",
      "{a} stands in the open, and the {noun} leans in to see",
      "{a} is alone on the {noun}, and nothing answers it",
      "the {s} side leaves {a} out in the cold, and the {noun} notices",
    ],
    climax: [
      "the board has stopped pretending to be a board",
      "every square on the board has a face now",
      "the {o} king is caught in the {noun}, and cannot find the way out",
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
    quiet: [
      "{a} rides out, {adj} and unafraid",
      "{a} takes its place at the front, and {verb}",
      "{a} advances, and the {s} side stands behind it",
    ],
    capture: [
      "{a} strikes true, and the whole board stands to watch",
      "{a} charges, and {b} falls before the {noun} rings",
      "{a} takes {b}, and the {s} side cheers",
    ],
    loss: [
      "the {o} side loses the {v} and steadies itself",
      "the {v} falls, and the {o} side picks up the pieces",
    ],
    check: [
      "{a} brings the {o} king to bay",
      "the {o} king is cornered, and {a} does not waver",
    ],
    exposed: [
      "{a} stumbles, and the {noun} carries it on",
      "{a} falls for a moment, then rises again",
    ],
    climax: [
      "the banners come out, one by one",
      "the ending is already in sight",
    ],
    stage: ["bravely", "with the whole board watching", "to the last square"],
    arc: [
      "the first banner is raised over the board",
      "the crowd can already see the ending",
    ],
  },
};

// lines that are the same in every genre
const SHARED = {
  open: [
    "the board is set, and both sides wait",
    "the {s} side makes the first move, and the room goes quiet",
    "the first step is taken, carefully",
  ],
  castle: [
    "the {s} king tucks in behind its rooks",
    "the {s} king steps to safety, and its rooks close around it",
  ],
  promo: [
    "a {s} pawn reaches the far edge and becomes a queen",
    "the {s} pawn is crowned at last, quietly",
  ],
  mate: [
    "the {o} king has nowhere left to go",
    "the {s} side closes the last door on the {o} king",
  ],
  win: [
    "{winner} carries the game home, softly",
    "{winner} wins, and the story is finished",
  ],
  resign: [
    "{loser} lays down the crown",
    "{loser} sets down the crown, and the {winner} side takes the board",
  ],
  draw: [
    "neither side can finish it, and the board goes still",
    "the game settles into a stillness nobody can break",
  ],
  memory: [
    "{f} is still remembered",
    "the board keeps the place where {f} stood",
    "{f} would have seen this coming",
    "nobody speaks of {f}, but the board remembers",
    "the square where {f} fell is still warm",
  ],
};

// fills the tokens in a line from the word banks and the story so far
const fill = (t, ctx) =>
  t.replace(/\{(\w+)\}/g, (_, k) => {
    if (k === "adj") return pick(TONE[temp].adj);
    if (k === "noun") return pick(TONE[temp].noun);
    if (k === "verb") return pick(VERB);
    return ctx[k] ?? "";
  });

// a line from a pool, preferring a sentence shape this game has not used yet.
// shapes are tracked by template, so the same sentence does not return with a new noun.
const say = (pool, ctx) => {
  const tpl = (story.tpl ||= []);
  const fresh = pool.filter((t) => !tpl.includes(t));
  const choices = fresh.length ? fresh : pool;
  for (let i = 0; i < 40; i++) {
    const t = pick(choices);
    const line = fill(t, ctx);
    if (!story.used.includes(line)) {
      tpl.push(t);
      return line;
    }
  }
  return `${fill(pick(pool), ctx)}, ${pick(VERB)}`;
};

// a word-level markov chain per genre, trained on that genre's own lines.
// it makes new lines in the same voice; the lines still name the moving piece.
const chains = {};

function chainFor(genre) {
  if (chains[genre]) return chains[genre];
  const G = GENRES[genre];
  // lines with a stage word need the story's mood, so they stay out of the chain
  const lines = ["quiet", "capture", "loss", "check", "exposed", "climax"]
    .flatMap((k) => G[k] || [])
    .filter((line) => !line.includes("{stage}"));
  const next = {};
  const starts = [];
  const ends = new Set();
  lines.forEach((line) => {
    const w = line.split(" ");
    if (w.length < 3) return;
    starts.push([w[0], w[1]]);
    ends.add(w[w.length - 2] + " " + w[w.length - 1]);
    for (let i = 0; i + 2 < w.length; i++) {
      const key = w[i] + " " + w[i + 1];
      (next[key] ||= []).push(w[i + 2]);
    }
  });
  chains[genre] = { next, starts, ends };
  return chains[genre];
}

// a new line from the genre's chain, or null if none came out well
function chainLine(genre, ctx) {
  const c = chainFor(genre);
  for (let t = 0; t < 40; t++) {
    const w = [...pick(c.starts)];
    while (w.length < 14) {
      const key = w[w.length - 2] + " " + w[w.length - 1];
      if (c.ends.has(key) && w.length >= 6 && Math.random() < 0.5) break;
      const opts = c.next[key];
      if (!opts) break;
      w.push(pick(opts));
    }
    // only finish on a word pair that ends a corpus line, so it reads as a whole line
    const last = w[w.length - 2] + " " + w[w.length - 1];
    if (w.length < 6 || !c.ends.has(last) || !w.join(" ").includes("{a}")) continue;
    const line = fill(w.join(" "), ctx);
    if (!story.used.includes(line)) return line;
  }
  return null;
}

const named = (c, t) => `the ${c === "w" ? "white" : "black"} ${NAMES[t]}`;
const side = (c) => (c === "w" ? "white" : "black");
const other = (c) => (c === "w" ? "b" : "w");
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
// computer opponent: plain minimax with alpha-beta pruning. no ai involved.
// scores are in centipawns from white's side, so a positive score favors white.
const WORTH = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const MATE = 100000;
const LEVELS = {
  easy: { depth: 1, slack: 120 },
  medium: { depth: 2, slack: 25 },
  hard: { depth: 3, slack: 0 },
};
let cpu = null; // the color the computer plays, or null when there is no computer
let cpuTimer = null;
let cpuLevel = LEVELS.medium;

// material, plus a small bonus for pieces near the center
function evaluate(g) {
  let s = 0;
  const b = g.board();
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = b[r][c];
      if (!p) continue;
      const center = 4 - Math.abs(3.5 - r) - Math.abs(3.5 - c);
      const v = WORTH[p.type] + center * 4;
      s += p.color === "w" ? v : -v;
    }
  }
  return s;
}

// best score for the side to move, looking `depth` moves ahead
function search(g, depth, alpha, beta) {
  if (g.game_over()) {
    if (g.in_checkmate()) return g.turn() === "w" ? -MATE - depth : MATE + depth;
    return 0;
  }
  if (depth === 0) return evaluate(g);
  const moves = g.moves({ verbose: true });
  if (g.turn() === "w") {
    let best = -Infinity;
    for (const m of moves) {
      g.move(m);
      best = Math.max(best, search(g, depth - 1, alpha, beta));
      g.undo();
      alpha = Math.max(alpha, best);
      if (alpha >= beta) break;
    }
    return best;
  }
  let best = Infinity;
  for (const m of moves) {
    g.move(m);
    best = Math.min(best, search(g, depth - 1, alpha, beta));
    g.undo();
    beta = Math.min(beta, best);
    if (alpha >= beta) break;
  }
  return best;
}

// scores every legal move and picks one of the best. easier levels accept
// moves close to the best, so the games vary.
function chooseMove(g, level) {
  const me = g.turn();
  const moves = g.moves({ verbose: true }).filter((m) => !m.promotion || m.promotion === "q");
  const scored = moves.map((m) => {
    g.move(m);
    const v = search(g, level.depth - 1, -Infinity, Infinity);
    g.undo();
    return { m, v };
  });
  scored.sort((a, b) => (me === "w" ? b.v - a.v : a.v - b.v));
  const top = scored[0].v;
  const close = scored.filter((x) => Math.abs(x.v - top) <= level.slack);
  return pick(close).m;
}

// the computer moves a moment after the player, so its turn reads as a turn
function cpuTurn() {
  if (!cpu || isOver() || game.turn() !== cpu) return;
  clearTimeout(cpuTimer);
  cpuTimer = setTimeout(() => {
    if (!cpu || isOver() || game.turn() !== cpu) return;
    const m = chooseMove(game, cpuLevel);
    play(m.from, m.to);
  }, 400);
}

// reads the opponent settings. the computer only plays in a game on this screen.
function readOpponent() {
  const vs = document.getElementById("opp").value;
  const as = document.getElementById("as").value;
  cpu = online() || vs !== "computer" ? null : as === "white" ? "b" : "w";
  cpuLevel = LEVELS[document.getElementById("level").value];
}

function syncOpponentFields() {
  const vs = document.getElementById("opp").value === "computer";
  document.getElementById("level-field").hidden = !vs;
  document.getElementById("as-field").hidden = !vs;
}

// joining or starting a room takes the game off the computer
function leaveComputer() {
  cpu = null;
  document.getElementById("opp").value = "two";
  syncOpponentFields();
}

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
// fallen: pieces taken so far. used: every line written this game, so none repeats.
let story = { fallen: [], used: [] };
// beats: one line per move, with its judgment. shown while the game is going.
let beats = [];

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

// the room code is the copy button: click it to copy
function showRoomCode(code) {
  const el = document.getElementById("netinfo");
  el.innerHTML = "";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "roomcode";
  btn.title = "copy room code";
  btn.textContent = code;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = "copied";
    } catch (err) {
      btn.textContent = "copy failed";
    }
    setTimeout(() => {
      btn.textContent = code;
    }, 1600);
  });
  el.append("room ", btn, ". waiting for a friend to join.");
}

function hostRoom() {
  if (peer) peer.destroy();
  roomCode = newRoomCode();
  peer = new Peer(ROOM + roomCode);
  myColor = "w";
  leaveComputer();
  showRoomCode(roomCode);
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
    leaveComputer();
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
        story,
        beats,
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
    const m = applyMove(msg.from, msg.to);
    if (!m) return;
    addLines(msg.lines);
    beats.push({ j: m.feel.judge, text: msg.lines[0] });
    startWriting();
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
    story = msg.story || { fallen: [], used: [] };
    beats = msg.beats || [];
    lastMove = null;
    selected = null;
    targets = [];
    fresh = poem.length;
  }
  renderAll();
}

function addCoord(btn, text, kind) {
  const span = document.createElement("span");
  span.className = `coord ${kind}`;
  span.textContent = text;
  btn.appendChild(span);
}

function renderBoard() {
  const board = document.getElementById("board");
  board.innerHTML = "";
  // black sees the board from their side, so their pieces sit at the bottom
  const flip = myColor === "b";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const fr = flip ? 7 - r : r;
      const fc = flip ? 7 - c : c;
      const name = FILES[fc] + (8 - fr);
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
      // rank numbers down the left edge, file letters along the bottom
      if (c === 0) addCoord(btn, String(8 - fr), "rank");
      if (r === 7) addCoord(btn, FILES[fc], "file");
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
  if (cpu && !isOver())
    text += game.turn() === cpu ? " the computer is thinking." : " your move.";
  if (online() && !isOver())
    text +=
      game.turn() === myColor ? " your move." : " waiting for your friend.";
  document.getElementById("statustext").textContent = text;
  // a solid white or black dot shows which side you are, only when you're in a room
  const dot = document.getElementById("side");
  dot.hidden = !online();
  dot.className = "side" + (myColor ? ` ${myColor === "w" ? "w" : "b"}` : "");
  dot.title = myColor === "w" ? "you are white" : myColor === "b" ? "you are black" : "";
  const done = isOver();
  document.getElementById("ptitle").textContent = done
    ? "the poem"
    : "the poem, so far";
  document.getElementById("resign").disabled = done;
}

// the whole poem is hidden at game end until the player asks for it
let showFull = false;

// a new line shows a "writing" note for a moment before it appears
let writing = false;
let writeTimer = null;
let animatedCount = 0;

function startWriting() {
  writing = true;
  clearTimeout(writeTimer);
  writeTimer = setTimeout(() => {
    writing = false;
    renderPoem();
  }, 1200);
}

function renderPoem() {
  const el = document.getElementById("poem");
  el.innerHTML = "";
  if (!poem.length) {
    el.innerHTML = '<p class="empty">no lines yet. make a move.</p>';
    return;
  }
  // once the game is finished: the whole poem, behind a button at the top
  if (isOver()) {
    const toggle = document.createElement("button");
    toggle.className = "btn primary poem-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", String(showFull));
    toggle.textContent = showFull ? "hide the whole poem" : "show the whole poem";
    toggle.addEventListener("click", () => {
      showFull = !showFull;
      renderPoem();
    });
    el.appendChild(toggle);
  }
  if (isOver() && showFull) {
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
    return;
  }
  // the good and bad moves, tinted mint or rose, during play and after
  const shown = writing ? beats.slice(0, -1) : beats;
  const marked = shown.filter((b) => b.j !== "calm");
  const isNew = shown.length > animatedCount;
  animatedCount = shown.length;
  marked.forEach((b, i) => {
    const row = document.createElement("span");
    row.className = `beat ${b.j}` + (isNew && i === marked.length - 1 ? " new" : "");
    row.appendChild(document.createTextNode(b.text));
    el.appendChild(row);
  });
  if (writing) {
    const note = document.createElement("span");
    note.className = "beat pending";
    note.textContent = "writing…";
    el.appendChild(note);
  }
}

// draws an arrow from the last move's start square to its end square
function showLastArrow() {
  if (!lastMove) return;
  const board = document.getElementById("board");
  board.querySelectorAll(".arrow").forEach((n) => n.remove());
  const flip = myColor === "b";
  const center = (sq) => {
    const fc = FILES.indexOf(sq[0]);
    const fr = 8 - Number(sq[1]);
    return [(flip ? 7 - fc : fc) + 0.5, (flip ? 7 - fr : fr) + 0.5];
  };
  const [x1, y1] = center(lastMove.from);
  const [x2, y2] = center(lastMove.to);
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "arrow");
  svg.setAttribute("viewBox", "0 0 8 8");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML =
    '<defs><marker id="head" markerUnits="userSpaceOnUse" markerWidth="0.6" markerHeight="0.6" refX="0.3" refY="0.3" orient="auto">' +
    '<path d="M0,0 L0.6,0.3 L0,0.6 z" fill="#9fdcc4"/></marker></defs>' +
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#9fdcc4" stroke-width="0.16" stroke-linecap="round" marker-end="url(#head)"/>`;
  board.appendChild(svg);
  setTimeout(() => svg.remove(), 2500);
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
  // the last move in plain words, with the l shortcut on its own faded line
  if (lastMove) {
    const side = lastMove.color === "w" ? "white" : "black";
    last.textContent = `last move: ${side} ${NAMES[lastMove.piece]}, ${lastMove.from} to ${lastMove.to}`;
  } else {
    last.textContent = `last move: ${history[history.length - 1]}`;
  }
  const hint = document.createElement("span");
  hint.className = "hint";
  hint.append("press ");
  const key = document.createElement("kbd");
  key.textContent = "l";
  hint.append(key, " to see it on the board");
  last.append(hint);
  // scroll only the move list, so the page itself doesn't jump
  const latest = list.querySelector(".last");
  if (latest.offsetTop < list.scrollTop) {
    list.scrollTop = latest.offsetTop;
  } else if (latest.offsetTop + latest.offsetHeight > list.scrollTop + list.clientHeight) {
    list.scrollTop = latest.offsetTop + latest.offsetHeight - list.clientHeight;
  }
}

function renderAll() {
  renderBoard();
  // the eyes glow only on the render right after a move, not on every redraw
  justMoved = null;
  renderStatus();
  renderPoem();
  renderMoves();
  renderSubtitle();
}

let subTimer = null;

// when the board is maximized, the newest poem line flashes at the bottom of the page
function renderSubtitle() {
  const el = document.getElementById("subtitle");
  const on = document.querySelector(".wrap").classList.contains("max");
  if (!on || !beats.length) {
    el.hidden = true;
    el.classList.remove("show");
    return;
  }
  const b = beats[beats.length - 1];
  const wasHidden = el.hidden;
  const changed = el.textContent !== b.text;
  el.hidden = false;
  el.className = "subtitle" + (b.j !== "calm" ? " " + b.j : "");
  if (changed) el.textContent = b.text;
  if (changed || wasHidden) {
    el.classList.add("show");
    clearTimeout(subTimer);
    subTimer = setTimeout(() => el.classList.remove("show"), 4000);
  }
}

function isOver() {
  return over || game.game_over();
}

function addLines(lines) {
  fresh = poem.length;
  poem.push(...lines);
  story.used.push(...lines);
}

function onSquare(name) {
  if (isOver()) return;
  if (online() && game.turn() !== myColor) return;
  if (cpu && game.turn() === cpu) return;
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
  if (m.captured) {
    story.fallen.push({ color: other(m.color), type: m.captured });
    story.fallenAt = history.length;
  }
  // drama builds with each good or bad move. every three of them is a new stage.
  const j = judge(m);
  if (j !== "calm") drama++;
  const stage = Math.min(2, Math.floor(drama / 3));
  const arc = stage > arcStage ? stage : 0;
  arcStage = Math.max(arcStage, stage);
  // queen tracking: taking a queen marks its side, and that side's queen back on the board is romantic
  if (m.captured === "q") queenGone[other(m.color)] = true;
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
// a move reads as one beat of the story: the main line says what happened,
// and the lines after it add the reaction, the memory, or the ending.
function buildLines(m) {
  const { judge: j, stage, arc } = m.feel;
  const G = GENRES[m.feel.genre];
  const foe = other(m.color);
  const ctx = {
    a: named(m.color, m.piece),
    b: m.captured ? named(foe, m.captured) : "",
    v: m.captured ? NAMES[m.captured] : "",
    s: side(m.color),
    o: side(foe),
    stage: G.stage[stage] ?? "",
  };
  const out = [];
  if (m.captured) {
    out.push(say(G.capture, ctx));
    out.push(say(G.loss, ctx));
    // sometimes a piece that fell earlier comes back to mind
    const earlier = story.fallen.slice(0, -1);
    if (earlier.length && Math.random() < 0.4) {
      const f = pick(earlier);
      out.push(say(SHARED.memory, { ...ctx, f: named(f.color, f.type) }));
    }
    if (game.in_check()) out.push(say(G.check, ctx));
  } else if (game.in_check() && !game.in_checkmate()) {
    out.push(say(G.check, ctx));
  } else if (j === "bad") {
    out.push(say(G.exposed, ctx));
  } else if (history.length <= 2) {
    out.push(say(SHARED.open, ctx));
  } else {
    // most calm lines come from the genre's own chain, the rest from its pools
    const fresh = Math.random() < 0.6 ? chainLine(m.feel.genre, ctx) : null;
    out.push(fresh ?? say(stage === 2 ? G.climax : G.quiet, ctx));
  }
  // the reply right after a capture often remembers the piece that fell, so the poem connects
  const fell = story.fallen[story.fallen.length - 1];
  if (!m.captured && fell && story.fallenAt && history.length - story.fallenAt === 1 && Math.random() < 0.7) {
    out.push(say(SHARED.memory, { ...ctx, f: named(fell.color, fell.type) }));
  }
  if (m.flags.includes("k") || m.flags.includes("q")) out.push(say(SHARED.castle, ctx));
  if (m.flags.includes("p")) out.push(say(SHARED.promo, ctx));
  if (arc) out.push(fill(G.arc[arc - 1], ctx));
  if (game.in_checkmate()) {
    out.push(say(SHARED.mate, ctx));
    out.push(say(SHARED.win, { ...ctx, winner: ctx.s, loser: ctx.o }));
  } else if (game.in_stalemate() || game.in_draw() || game.in_threefold_repetition()) {
    out.push(say(SHARED.draw, ctx));
  }
  return out;
}

function play(from, to) {
  if (online() && game.turn() !== myColor) return;
  const m = applyMove(from, to);
  if (!m) return;
  const lines = buildLines(m);
  addLines(lines);
  beats.push({ j: m.feel.judge, text: lines[0] });
  send({ type: "move", from, to, lines });
  startWriting();
  renderAll();
  cpuTurn();
}

function resign() {
  if (isOver()) return;
  const loser = online() ? myColor : cpu ? other(cpu) : game.turn();
  const winner = loser === "w" ? "b" : "w";
  over = true;
  selected = null;
  targets = [];
  resultText = resignText(side(loser), side(winner));
  const ctx = { loser: side(loser), winner: side(winner) };
  const lines = [say(SHARED.resign, ctx), say(SHARED.win, ctx)];
  addLines(lines);
  send({ type: "resign", loser: side(loser), winner: side(winner), lines });
  renderAll();
}

function resetState() {
  clearTimeout(cpuTimer);
  game = new Chess();
  selected = null;
  targets = [];
  lastMove = null;
  poem = [];
  fresh = 0;
  over = false;
  showFull = false;
  resultText = "";
  history = [];
  drama = 0;
  arcStage = 0;
  peak = { w: 0, b: 0 };
  minBal = { w: 99, b: 99 };
  queenGone = { w: false, b: false };
  story = { fallen: [], used: [] };
  beats = [];
}

function newGame() {
  resetState();
  send({ type: "new" });
  readOpponent();
  renderAll();
  cpuTurn();
}

document.getElementById("new").addEventListener("click", newGame);
document.getElementById("resign").addEventListener("click", resign);
document.getElementById("host").addEventListener("click", hostRoom);
document
  .getElementById("join")
  .addEventListener("click", () =>
    joinRoom(document.getElementById("code").value),
  );

// replaces a select's native menu with a styled one; the select stays the source of truth
function enhanceSelect(sel) {
  const wrap = document.createElement("div");
  wrap.className = "dd";
  sel.parentNode.insertBefore(wrap, sel);
  wrap.appendChild(sel);
  sel.classList.add("native");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "dd-btn";
  btn.setAttribute("aria-haspopup", "listbox");
  btn.setAttribute("aria-expanded", "false");
  const menu = document.createElement("ul");
  menu.className = "dd-menu";
  menu.setAttribute("role", "listbox");
  menu.hidden = true;
  const sync = () => {
    btn.textContent = sel.options[sel.selectedIndex].textContent;
    menu.querySelectorAll("button").forEach((b) => {
      b.classList.toggle("on", b.dataset.value === sel.value);
    });
  };
  const close = () => {
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };
  Array.from(sel.options).forEach((o) => {
    const li = document.createElement("li");
    const item = document.createElement("button");
    item.type = "button";
    item.textContent = o.textContent;
    item.dataset.value = o.value;
    item.setAttribute("role", "option");
    item.addEventListener("click", () => {
      sel.value = o.value;
      sel.dispatchEvent(new Event("change"));
      sync();
      close();
      btn.focus();
    });
    li.appendChild(item);
    menu.appendChild(li);
  });
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    document.querySelectorAll(".dd-menu").forEach((m) => (m.hidden = true));
    menu.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
  wrap.append(btn, menu);
  sync();
}

document.addEventListener("click", () => {
  document.querySelectorAll(".dd-menu").forEach((m) => (m.hidden = true));
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".dd-menu").forEach((m) => (m.hidden = true));
});
enhanceSelect(document.getElementById("genre"));
enhanceSelect(document.getElementById("temp"));
enhanceSelect(document.getElementById("opp"));
enhanceSelect(document.getElementById("level"));
enhanceSelect(document.getElementById("as"));
for (const id of ["opp", "level", "as"]) {
  document.getElementById(id).addEventListener("change", () => {
    syncOpponentFields();
    if (online()) {
      leaveComputer();
      return;
    }
    newGame();
  });
}
syncOpponentFields();

document.getElementById("genre").addEventListener("change", (e) => {
  genre = e.target.value;
});
document.getElementById("temp").addEventListener("change", (e) => {
  temp = e.target.value;
});

// copy icon, and the icons it shows after copying
const COPY_ICON =
  '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="9" height="9"/><path d="M11 5V2H2v9h3"/></svg>';
const DONE_ICON =
  '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5"/></svg>';
const FAIL_ICON =
  '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 4 L12 12 M12 4 L4 12"/></svg>';
const copyBtn = document.getElementById("copy");
const COPY_LABEL = `${COPY_ICON}<span>copy poem</span>`;
copyBtn.innerHTML = COPY_LABEL;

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
    btn.innerHTML = `${DONE_ICON}<span>copied</span>`;
  } catch (err) {
    btn.innerHTML = `${FAIL_ICON}<span>copy failed</span>`;
  }
  setTimeout(() => {
    btn.innerHTML = COPY_LABEL;
  }, 1600);
});

// press l to flash the last move as an arrow on the board
document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() !== "l" || e.metaKey || e.ctrlKey || e.altKey) return;
  if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
  showLastArrow();
});

// the info button shows the local game note
document.getElementById("info").addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const text = document.getElementById("infotext");
  text.hidden = !text.hidden;
  btn.setAttribute("aria-expanded", String(!text.hidden));
});

// corner arrows in, or out, on the board
const MAX_ICON =
  '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg>';
const MIN_ICON =
  '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 2v4H2M10 2v4h4M10 14v-4h4M6 14v-4H2"/></svg>';
const maxBtn = document.getElementById("max");
maxBtn.innerHTML = MAX_ICON;
maxBtn.addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const on = document.querySelector(".wrap").classList.toggle("max");
  btn.innerHTML = on ? MIN_ICON : MAX_ICON;
  btn.title = on ? "shrink board" : "maximize board";
  btn.setAttribute("aria-label", btn.title);
  btn.setAttribute("aria-pressed", String(on));
  renderSubtitle();
});

resetState();
renderAll();
