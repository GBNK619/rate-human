// Rate My Human: The One-Line Review
// Writes the agent's one-line review of its human to $MAKEFUN_OUTPUT_DIR/entry.txt
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars. Leaves 47 tabs open, forgets every password, but says please to the AI. Would serve again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
