1. Set dancingball.cmt
2. load "dancingball" or cload "dancingball"
3. run

DANCING BALL by M.Sumiyoshi — PC-8001 N-BASIC.
マイコンBASICマガジン 1987年9月号 掲載。

## Browser version

`html/index.html` is a line-by-line port of the N-BASIC program to JavaScript.

    node tools/serve.js      # then open http://localhost:8001/html/

Keys: ← / 4 left, → / 6 right, Space jump, Enter password, G give up.

## Listing

`dancingball.bas` is the program decoded from the .cmt image
(`node tools/detok.js dancingball.cmt`), with PC-8001 graphic characters
shown as Unicode look-alikes.
