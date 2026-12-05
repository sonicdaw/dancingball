1. Set dancingball.cmt
2. load "dancingball" or cload "dancingball"
3. run

DANCING BALL by M.Sumiyoshi — PC-8001 N-BASIC.
マイコンBASICマガジン 1987年9月号 掲載。

## Browser versions

    node tools/serve.js      # then open http://localhost:8001/html/

- `html/index.html` — **DANCING BALL**, a 3D remake (three.js). Same rules and
  12 stages as the original, plus four tutorial rooms (move & break, push up & break, make a step,
  just-within-reach) in the basement (B1); each cleared stage climbs one floor. No passwords:
  progress is saved in the browser (localStorage). Look: a toy-block tower; each floor's bricks share one colour.
  Keys: ← → move, Space jump, G give up, M sound, Esc title. Japanese by default;
  the ENGLISH button (bottom left) switches. Remake-only changes: a short hang at the top
  of a full jump, and an automatic give-up once a stage can no longer be cleared.
  Story: a gust blew away the keeper who wound the music box on the roof; its notes
  scattered and hardened into the blocks. Breaking a block frees its note, a cleared
  floor makes a note staircase up, and at the top the ball winds the spring. A short
  opening scene plays before the tutorial (skip with Enter, Space, Esc or a click).
- `html/original.html` — a line-by-line port of the N-BASIC program to JavaScript.
  Keys: ← / 4 left, → / 6 right, Space jump, Enter password, G give up.

## Listing

`dancingball.bas` is the program decoded from the .cmt image
(`node tools/detok.js dancingball.cmt`), with PC-8001 graphic characters
shown as Unicode look-alikes.
