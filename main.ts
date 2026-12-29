// Reverse the lines of a file, byte for byte.
//
// A line ends at LF (byte 0x0A) and nowhere else: CR, VT, FF, U+0085,
// U+2028 and U+2029 are ordinary content and are kept exactly where they
// stand. A trailing LF ends the last line (no extra empty line follows
// it); a last line without an LF is still a line and gains one in the
// output. An empty file gives an empty output.
//
// Everything is done on raw bytes. The input is never decoded to text,
// so a BOM (U+FEFF) at the start stays a character of the first line,
// NUL and other control bytes pass through untouched, and no multi-byte
// character can be split, normalised or repaired.
//
// Method: record the byte offset where each line starts (one indexOf
// scan), allocate the answer once at its final size, then copy the
// lines into it back to front, each followed by a single LF. That is
// linear work with no per-line allocation, so 1,000,000 lines and
// 10,000,000 bytes finish far inside the time limits.

const fs = require("node:fs");

const LF = 0x0a;

function reverseLines(buf) {
  const len = buf.length;
  if (len === 0) return buf;

  // Start offset of every line. A start is recorded only where a line
  // actually begins: after the file's final LF there is no further
  // line, and a final stretch with no LF is one last line.
  const starts = [];
  let pos = 0;
  for (;;) {
    const nl = buf.indexOf(LF, pos);
    if (nl === -1) {
      if (pos < len) starts.push(pos);
      break;
    }
    starts.push(pos);
    pos = nl + 1;
    if (pos === len) break;
  }

  // The answer holds every line byte plus one LF per line: exactly the
  // input's size, or one byte more when the input's last line had no
  // LF of its own.
  const out = Buffer.allocUnsafe(len + (buf[len - 1] === LF ? 0 : 1));
  let write = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    // A line runs up to (not including) the LF that ends it: the byte
    // just before the next line's start, or the end of the file.
    let end;
    if (k + 1 < starts.length) end = starts[k + 1] - 1;
    else end = buf[len - 1] === LF ? len - 1 : len;
    buf.copy(out, write, start, end);
    write += end - start;
    out[write++] = LF;
  }
  return out;
}

function main() {
  const arg = process.argv[2];
  if (arg) {
    // Brief mode: path argument in, answer to standard output.
    process.stdout.write(reverseLines(fs.readFileSync(arg)));
    return;
  }
  // Grader mode: no argument. The one file in /input is <id>.in and
  // the answer belongs in /output/<id>.out. The listing is sorted so
  // the choice is the same on every run, whatever order the directory
  // happens to report; hidden files are not test cases.
  const names = fs
    .readdirSync("/input")
    .filter((n) => !n.startsWith("."))
    .sort();
  const name = names.find((n) => n.endsWith(".in")) || names[0];
  const id = name.endsWith(".in") ? name.slice(0, -3) : name;
  const answer = reverseLines(fs.readFileSync("/input/" + name));
  fs.mkdirSync("/output", { recursive: true });
  const target = "/output/" + id + ".out";
  fs.writeFileSync(target, answer);
  // The grader reads the answer as another user; make sure it can.
  fs.chmodSync(target, 0o644);
}

main();
