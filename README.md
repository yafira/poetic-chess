# poetic chess

a chess board where every move writes a line of poetry. when the game ends, the lines form a poem you can read and copy.

there's no clock, so take your time.

![a game in progress, with the board, moves, and poem panel](assets/screenshot.png)

![the poem panel with good moves in mint and a bad move in pink](assets/poem-screenshot.png)

## running it

open `index.html` in a browser. there's no build step. the first time you load the page, you need an internet connection so it can fetch chess.js, peerjs and the fonts.

## tech stack

- **html, css and javascript.** no framework and no build step. the page is one board of 64 buttons plus a few controls, which plain javascript handles easily.
- **[chess.js](https://github.com/jhlywa/chess.js) 0.10.3** handles the rules: legal moves, check, checkmate, and draws.
- **[peerjs](https://peerjs.com) 1.5.4** links two browsers directly for play with a friend.
- **the computer opponent** is a minimax search with alpha-beta pruning, written for this project.
- **the poem** uses word lists for each genre and a small markov chain, also written for this project.
- **fonts:** IBM Plex Mono from google fonts, and Departure Mono, included in `fonts/`.

## how the poem is written

each move is judged as calm, good or bad. a capture or a check is good. a move that leaves the moved piece open to a capture is bad. the line for a move follows its judgment and names the piece that moved.

```mermaid
flowchart LR
  A["your move"] --> B{"capture or check?"}
  B -- yes --> G["good"]
  B -- no --> C{"is the piece left open?"}
  C -- yes --> D["bad"]
  C -- no --> E["calm"]
  classDef box fill:#241a33,stroke:#a895bd,color:#eee4f7
  classDef good fill:#c4f6e6,stroke:#c4f6e6,color:#1c1427
  classDef bad fill:#e9a6d8,stroke:#e9a6d8,color:#1c1427
  classDef hi fill:#241a33,stroke:#9fdcc4,color:#eee4f7
  class A,B,C,E box
  class G good
  class D bad
```

captures, castling, promotion, check and the end of the game also add their own lines.

every three good or bad moves, the story moves to a new stage, and that stage adds a line that changes the mood.

```mermaid
flowchart LR
  S0["stage 0<br/>fewer than 3 good or bad moves"] -- "3 good or bad" --> S1["stage 1"]
  S1 -- "6 good or bad" --> S2["stage 2"]
  classDef box fill:#241a33,stroke:#a895bd,color:#eee4f7
  classDef good fill:#c4f6e6,stroke:#c4f6e6,color:#1c1427
  classDef bad fill:#e9a6d8,stroke:#e9a6d8,color:#1c1427
  classDef hi fill:#241a33,stroke:#9fdcc4,color:#eee4f7
  class S0,S1 box
  class S2 hi
```

### genre

the genre sets the mood of the lines.

- **auto** is the default. it picks a genre from how the game is going. a rook or more down is horror. getting your queen back is romantic. losing a clear lead is tragic. never falling behind and then pulling ahead is heroic. anything else is quiet.
- **quiet**, **romantic**, **tragic**, **horror** and **heroic** let you pick one yourself.

### tone

the tone sets how warm or cool the words are: warm, neutral or cool. each player's genre and tone shape the lines they write.

most of the lines come from a fixed set for each genre. about six in ten calm and climax lines are new each time: a small markov chain, trained on that genre's own lines, writes them. every line still names the piece that moved, and no line repeats within a game.

the lines are random, so two games never write the same poem.

## during a game

while you play, the poem panel shows only the good and bad moves. good moves are a light turquoise and bad moves are a cool pink, so you can see how the game is going without reading every line.

to see where the last move went, press **l**. an arrow flashes from the square the piece left to the square it landed on. the line under the board also names the last move.

the board is labeled with ranks and files, so you can read any square by its name.

## when the game ends

the panel shows the good and bad moves, and a button for the whole poem. press **show the whole poem** to read all of it. press it again to hide it.

the moves are listed above the poem, with the last move in words and the **l** shortcut below it.

**copy poem** copies the poem with a header: the title, the date, the number of moves, and the result.

## the board

the icon at the end of the controls row, next to the tone setting, makes the board larger and hides the poem panel. press it again to go back. while the board is maximized, the newest line of the poem appears for a few seconds at the bottom of the page, like a subtitle.

when a piece lands, its eyes glow mint for a moment. if your system has reduced motion turned on, they don't.

## playing the computer

pick **computer** in the opponent setting above the board. you can also pick a level (easy, medium or hard) and the color you play.

the computer uses minimax with alpha-beta pruning. it scores each of its moves by the reply that is worst for it, then plays the best of those scores. easy looks one move ahead and sometimes picks a close move, medium looks two moves ahead, and hard looks three. no AI model is involved. the computer's moves are judged and written into the poem like yours.

```mermaid
flowchart TD
  R["computer to move"] --> A["move A: -2"]
  R --> B["move B: +1"]
  R --> C["move C: -4"]
  A --> A1["+1"]
  A --> A2["-2"]
  B --> B1["+3"]
  B --> B2["+1"]
  C --> C1["0"]
  C --> C2["-4"]
  classDef box fill:#241a33,stroke:#a895bd,color:#eee4f7
  classDef good fill:#c4f6e6,stroke:#c4f6e6,color:#1c1427
  classDef bad fill:#e9a6d8,stroke:#e9a6d8,color:#1c1427
  classDef hi fill:#241a33,stroke:#9fdcc4,color:#eee4f7
  class R,A,B,C,A1,A2,B1,B2,C1,C2 box
  class B hi
```

in this tree, each of the computer's moves is scored by the reply that is worst for it, so A scores -2, B scores +1 and C scores -4. the computer plays B.

changing the opponent, level or color starts a new game. the computer is off when you start or join a room.

## playing with a friend

one player clicks **start a room**. the room code appears in the message under the buttons, and clicking the code copies it. the other player types the code into the box and clicks **join**.

both screens stay in sync, and each player moves their own color. the black player sees the board from their side. the connection uses peerjs, which links the two browsers directly, so both players need to keep the page open. if one of you leaves, the game goes back to a local game.
