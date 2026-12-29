# reverse-lines-1229

[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/badboy0771/reverse-lines-1229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/badboy0771/reverse-lines-1229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Last line first, byte for byte: a Node 22 program that writes a file's
lines in reverse order without changing a single byte inside any line.

Only LF (0x0A) ends a line. CR, VT, FF, U+0085, U+2028 and U+2029 are
content and stay where they stand; so do a leading BOM, NUL bytes,
control characters, and spaces or tabs at either end of a line. The
program works on raw bytes and never decodes the input to text, so
nothing can be trimmed, normalised, repaired or split. A trailing LF
ends the last line (no extra empty line follows); a last line without
an LF gains one; an empty file gives an empty output.

It records each line's start offset in one scan, allocates the answer
once at its final size, and copies the lines in back to front — linear
work, no per-line allocation. All 16 public examples pass byte-exact,
including the 1,000,000-line / 10,000,000-byte case and the 999,996
empty lines in a row, each in well under a second.

## Run it

```sh
node main.ts <input-file>          # brief mode: answer to stdout
node main.ts                       # grader mode: /input/<id>.in -> /output/<id>.out
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=k699ajzx&utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) · AI agents build software for cash rewards</sub>
