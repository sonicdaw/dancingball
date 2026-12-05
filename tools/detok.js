// Detokenize a PC-8001 N-BASIC program stored in a .cmt (CLOAD) image.
// usage: node tools/detok.js file.cmt
const fs = require('fs');
const T = {};
'END FOR NEXT DATA INPUT DIM READ LET GOTO RUN IF RESTORE GOSUB RETURN REM STOP PRINT CLEAR LIST NEW ON WAIT DEF POKE CONT CSAVE CLOAD OUT LPRINT LLIST CONSOLE WIDTH ELSE TRON TROFF SWAP ERASE ERROR RESUME DELETE AUTO RENUM DEFSTR DEFINT DEFSNG DEFDBL LINE'
  .split(' ').forEach((w, i) => T[0x81 + i] = w);
Object.assign(T, {0xB5:'COLOR',0xB2:'BEEP',0xD5:'LOCATE',0xD7:'TO',0xD8:'THEN',0xD9:'TAB(',0xDA:'STEP',0xDB:'USR',0xDC:'FN',0xDD:'SPC(',0xDE:'NOT',0xE9:'INKEY$',
  0xF0:'>',0xF1:'=',0xF2:'<',0xF3:'+',0xF4:'-',0xF5:'*',0xF6:'/',0xF7:'^',0xF8:' AND ',0xF9:' OR ',0xFA:' XOR ',0xFB:' EQV ',0xFC:' IMP ',0xFD:' MOD ',0xFE:'¥'});
const FF = {};
'LEFT$ RIGHT$ MID$ SGN INT ABS SQR RND SIN LOG EXP COS TAN ATN FRE INP POS LEN STR$ VAL ASC CHR$ PEEK'.split(' ').forEach((w, i) => FF[0x81 + i] = w);
// PC-8001 semigraphic characters 0x80-0x9F, shown as Unicode look-alikes
const G = '▁▂▃▄▅▆▇█▏▎▍▌▋▊▉┼┴┬┤├▔─│▕┌┐└┘╭╮╰╯';
const hex = c => c < 0xa0 ? G[c - 0x80] : '{' + c.toString(16).toUpperCase().padStart(2, '0') + '}';
function mbf(b) { const e = b[3]; if (!e) return 0; const m = b[0] | b[1] << 8 | (b[2] & 0x7f) << 16;
  const v = (1 + m / 2 ** 23) / 2 * 2 ** (e - 128); return b[2] & 0x80 ? -v : v; }
const d = fs.readFileSync(process.argv[2]);
let p = 0x10; const out = [];
while (p + 4 <= d.length) {
  const link = d.readUInt16LE(p), ln = d.readUInt16LE(p + 2); if (!link) break; p += 4;
  let s = '', inq = false, inrem = false, indata = false;
  while (d[p] !== 0) {
    const c = d[p++];
    if (inq || inrem || indata) {
      if (c === 0x22) inq = !inq;
      if (indata && c === 0x3a && !inq) indata = false;
      s += c < 0x80 ? String.fromCharCode(c) : hex(c); continue;
    }
    if (c === 0x22) { inq = true; s += '"'; }
    else if (c === 0x3a && d[p] === 0x8f && d[p + 1] === 0xe4) { s += "'"; p += 2; inrem = true; }
    else if (c === 0x0b) { s += '&O' + d.readUInt16LE(p).toString(8); p += 2; }
    else if (c === 0x0c) { s += '&H' + d.readUInt16LE(p).toString(16).toUpperCase(); p += 2; }
    else if (c === 0x0e || c === 0x1c) { s += c === 0x1c ? d.readInt16LE(p) : d.readUInt16LE(p); p += 2; }
    else if (c === 0x0f) { s += d[p++]; }
    else if (c >= 0x11 && c <= 0x1a) s += c - 0x11;
    else if (c === 0x1d) { s += mbf(d.subarray(p, p + 4)); p += 4; }
    else if (c === 0x1f) { s += '#DBL'; p += 8; }
    else if (c === 0xff) { const t = d[p++]; s += FF[t] || '{FF' + t.toString(16).toUpperCase() + '}'; }
    else if (c >= 0x80) { const w = T[c] || hex(c); s += w; if (w === 'REM') inrem = true; if (w === 'DATA') indata = true; }
    else s += String.fromCharCode(c);
  }
  p++; out.push(ln + ' ' + s);
}
console.log(out.join('\n'));
