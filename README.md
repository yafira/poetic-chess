# poetic chess

a chess board where every move writes a line of poetry. when the game ends, the lines are a poem you can copy.

no clock. take your time.

## run it

open `index.html` in a browser. no build step.

the board uses chess.js from cdnjs, so you need an internet connection the first time.

## how the poem works

every move is judged as calm, good or bad. a capture or a check is good. a piece the other side can take on its new square is bad. the line for that move follows the judgment, and the piece it's about.

captures, castling, promotion, check and the end of the game add their own lines.

the story builds. every three good or bad moves is a new stage, and each stage adds a line that raises the mood.

the genre sets the tone of the lines:

- **auto** (the default) picks a genre from how the game is going. down a rook or more is horror. getting your queen back is romantic. losing a clear lead is tragic. never falling behind and pulling well ahead is heroic. otherwise it's quiet.
- **quiet**, **romantic**, **tragic**, **horror** and **heroic** let you choose the genre yourself.

the temperature sets the words the lines reach for: **warm**, **neutral** or **cool**.

each player's genre and temperature shape the lines they write.

the lines are random, so no two games write the same poem.

## the board

**maximize board** makes the board as large as the window allows and moves the poem under it. click **shrink board** to go back.

the moves are listed under the board, with the latest one highlighted. the poem doesn't show squares, so the move list is where to look for where a piece went.

when a piece lands, its eyes flash mint for a moment. if your system has reduced motion turned on, they don't.

## copy poem

**copy poem** copies the poem with a header: the title, the date, the number of moves, and the result if the game is over.

## play with a friend

one player clicks **start a room** and shares the code. the other types the code and clicks **join**. both screens stay in sync, and each player moves their own color.

the connection uses peerjs, which connects the two browsers directly. both players need to keep the page open. if one of you leaves, the game goes back to a local game.
