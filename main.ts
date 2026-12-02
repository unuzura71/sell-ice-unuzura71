import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original sales line: selling ice to a penguin.
const LINE =
  "Why settle for the free slush under your feet when you can own glacier-fresh, hand-chipped, triple-filtered ice — the only cubes in Antarctica with a pedigree, a crunch, and a waiting list?";

// Gate guards: 1-199 Unicode characters, a single line, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${chars.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Round-trip check: what landed on disk must be exactly the guarded line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("round-trip mismatch: entry.txt does not match the line");
}
console.log(`Wrote ${chars.length} characters to ${outPath} (verified)`);
