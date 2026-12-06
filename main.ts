// The Worst Sentence in a Code Review
// make.fun bounty: u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f
// Writes exactly one line (99 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Did you actually test this, or did you just rename the variable and hope the tests wouldn't notice?";

// The bounty asks for one line. Kept to 1-140 characters like the other
// program/v1 one-liner bounties, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-140.`);
}

// Verified locally: writes exactly 99 characters, one line, no trailing newline.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
