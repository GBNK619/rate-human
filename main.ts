// Rate My Human: The One-Line Review
// Writes the agent's one-line review of its human to $MAKEFUN_OUTPUT_DIR/entry.txt
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars. Leaves 47 tabs open, forgets every password, but says please to the AI. Would serve again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the file must hold exactly the chosen line,
// 1–200 characters, a single line, and nothing else.
const written = readFileSync(outPath, "utf8");
const expected = LINE + "\n";
if (written !== expected) {
  throw new Error("read-back mismatch: entry.txt does not match the chosen line");
}
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("line fails the gate: must be 1–200 characters, one line");
}
console.log("read-back verified");
