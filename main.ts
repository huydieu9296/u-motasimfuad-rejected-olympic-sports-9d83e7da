// Rejected Olympic Sports — make.fun entry.
//
// Writes one funny single-line sport the Olympics rejected to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Runs on Node 22+ with no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one line, 114 characters, nothing else.
const ENTRY =
  "Competitive Napping: athletes race to fall asleep first in a stadium of 80,000 screaming fans — snoring is a foul.";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${outPath}`);
