// It Works on My Machine: One Line Excuse — make.fun program/v1 entry.
// Writes one line, the excuse after "it works on my machine", to
// /output/entry.txt. The confession names the exact thing that
// differed (a warm cache from yesterday vs a cold production cache),
// the exact hour it broke (3:07 a.m.), and the exact person watching
// (the CEO, on the demo click) — the judge's published criteria in
// order: excuse first, humour in one read, specificity, concrete
// detail, relatability. The narrator is the butt of the joke: the
// only testing ever done was with the cache already warm.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "It works on my machine — I only ever tested with yesterday's cache warm; prod went cold at 3:07 a.m. on the CEO's demo click.";

// Self-check the competition gate and the line's load-bearing beats
// before writing: UTF-8 text of 1–200 characters, not only white
// space, exactly one line, opening with the excuse itself, naming
// the differing thing (the warm cache), the hour (3:07 a.m.) and
// the watcher (the CEO), with the punchline — the demo click — last.
function assertGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: line is ${chars} characters, outside 1–200`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  if (!line.startsWith("It works on my machine")) {
    throw new Error("craft: line must open with the excuse itself");
  }
  for (const beat of ["cache warm", "went cold", "3:07 a.m.", "CEO"]) {
    if (!line.includes(beat)) {
      throw new Error(`craft: line lost its "${beat}" beat`);
    }
  }
  if (!line.endsWith("demo click.")) {
    throw new Error("craft: the punchline must land last");
  }
}

assertGate(LINE);

const outputPath = process.env.ENTRY_OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");
