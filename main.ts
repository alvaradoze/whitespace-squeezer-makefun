const fs = require("fs");
const buf = fs.readFileSync(process.argv[2]);
let w = 0;
let state = 0;
for (let r = 0; r < buf.length; r++) {
  const c = buf[r];
  if (c > 32) {
    if (state === 2) buf[w++] = 32;
    buf[w++] = c;
    state = 1;
  } else if (c === 10) {
    buf[w++] = 10;
    state = 0;
  } else if (state === 1) {
    state = 2;
  }
}
process.stdout.write(buf.subarray(0, w));
