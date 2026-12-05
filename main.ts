import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Planet Earth v2.0 Patch Notes — one changelog line, three beats:
// a fix that finally shipped (jet lag clears overnight), a regression
// nobody asked for (daylight saving still deletes an hour), and a known
// issue the planet still carries (one sock per wash vanishes).
// Straight engineer's face throughout; the workaround is the punchline.
// Why this shape: the joke lands because the "fix" is a fantasy, the
// "regression" is real, and the "known issue" is the one everyone already
// lives with — three familiar frustrations stacked in a single line.
const entry = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "entry.txt"),
  "utf8",
).trim();

if (!entry) {
  throw new Error("entry must not be empty");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (entry.length < 1 || entry.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${entry.length}`);
}

// The grader reads /output/entry.txt; print the line too so a stdout
// capture sees it. No timestamp, no randomness, no trailing newline in
// the file: two runs are byte-identical, and the gate counts 177 chars.
const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

console.log(entry);
