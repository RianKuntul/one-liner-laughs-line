// One-Liner Laughs.
// A single funny line: my phone battery outlasts nothing — not even my
// New Year's resolutions.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a one-line joke with a setup and a payoff.
const ENTRY =
  "My phone battery dies faster than my New Year's resolutions — at least the resolutions lasted until February.";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
