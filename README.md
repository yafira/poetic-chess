# poetic chess

a chess board where every move writes a line of poetry. when the game ends, the lines are a poem you can copy.

no clock. take your time.

## run it

open `index.html` in a browser. no build step.

the board uses chess.js from cdnjs, so you need an internet connection the first time.

## how the poem works

each piece has its own voice. a pawn, horse, bishop, rook, queen and king each write a different kind of line. captures, castling, promotion, check and the end of the game add their own lines.

the lines are random, so no two games write the same poem.

## play with a friend

one player clicks **start a room** and shares the code. the other types the code and clicks **join**. both screens stay in sync, and each player moves their own color.

the connection uses peerjs, which connects the two browsers directly. both players need to keep the page open. if one of you leaves, the game goes back to a local game.
