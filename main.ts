// Balanced brackets checker: one true/false verdict per input line.
// Reads the only file in MAKEFUN_INPUT_DIR (fallback /input), named <id>.in,
// and writes MAKEFUN_OUTPUT_DIR (fallback /output)/<id>.out.
// One output line per input line: "true" or "false", each ending with LF.
// Only ( ) [ ] { } count; every other byte is ignored. A line ends only at
// LF (0x0A). Scanning raw bytes is safe: the six brackets are ASCII and
// UTF-8 multibyte sequences never contain ASCII bytes, so characters such
// as BOM, NUL, U+0085, U+2028 and U+2029 are naturally ordinary content.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const entries = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
if (entries.length !== 1) {
  throw new Error("expected exactly one .in file in input directory");
}
const inputName = entries[0];
const id = inputName.slice(0, -3);
const data: Buffer = readFileSync(join(inputDir, inputName));

// Iterative stack of expected closing bytes. Depth can reach 10,800, so
// recursion is avoided entirely; the stack array is reused across lines
// and only its live prefix (indices below depth) is meaningful. Once a
// line is known unbalanced, scanning skips straight to its LF, which
// keeps long faulty lines cheap while preserving the line count.
const stack: number[] = [];
let depth = 0;
let ok = true;
const out: string[] = [];

for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 0x0a) {
    // LF: end of line.
    out.push(ok && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    ok = true;
  } else if (!ok) {
    // Line already unbalanced; only LF matters now.
    continue;
  } else if (b === 0x28) {
    // (
    stack[depth++] = 0x29; // expects )
  } else if (b === 0x5b) {
    // [
    stack[depth++] = 0x5d; // expects ]
  } else if (b === 0x7b) {
    // {
    stack[depth++] = 0x7d; // expects }
  } else if (b === 0x29 || b === 0x5d || b === 0x7d) {
    // ) ] }
    if (depth === 0 || stack[depth - 1] !== b) {
      ok = false;
    } else {
      depth--;
    }
  }
  // All other bytes are ignored.
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + ".out"), out.join(""));
