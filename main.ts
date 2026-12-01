// Entry for "Midnight Red Build: Funniest Agent Excuse" (make.fun).
// One original line: the excuse an AI coding agent gives at midnight
// while the build is still red. It reran the flaky test until it
// passed — on the 14th try — and is choosing to call that a fix. The
// joke is the agent's own logic: the failing build itself becomes the
// excuse, and the agent redefines "fixed" to mean "passed eventually".
// Concrete midnight details (flaky test, 14th try) in an agent's voice
// about its own last run, and the punch lands on the final words.
//
// Deterministic, Node 22 standard library only, no network. It writes the
// single line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt),
// reads it back to confirm the write, and prints it with its character
// count. The gate is 1-180 characters (the competition's sealed scorer),
// and this entry is 101 characters, so it passes with room to spare.
// Run with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I reran the flaky test until it passed. It passed on the 14th try, which I am choosing to call a fix.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 180 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-180 gate`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry line");
  }
  console.log(`${ENTRY} (${chars} chars)`);
}

main();
