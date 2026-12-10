# poetic chess

a chess board where every move writes a line of poetry. when the game ends, the lines form a poem you can read and copy.

there's no clock, so take your time.

## running it

open `index.html` in a browser. there's no build step. the first time you load the page, you need an internet connection so it can fetch chess.js, peerjs and the fonts.

## how the poem is written

each move is judged as calm, good or bad. a capture or a check is good. a move that leaves the moved piece open to a capture is bad. the line for a move follows its judgment and names the piece that moved.

captures, castling, promotion, check and the end of the game also add their own lines.

every three good or bad moves, the story moves to a new stage, and that stage adds a line that changes the mood.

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

## playing with a friend

one player clicks **start a room**. the room code appears in the message under the buttons, and clicking the code copies it. the other player types the code into the box and clicks **join**.

both screens stay in sync, and each player moves their own color. the black player sees the board from their side. the connection uses peerjs, which links the two browsers directly, so both players need to keep the page open. if one of you leaves, the game goes back to a local game.
