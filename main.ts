// The Funniest Gym Excuse — u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes a single original one-line gym excuse to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Can't make the gym today — my pre-workout kicked in on the drive over, so I did three sets of aggressively nodding at red lights and logged it as cardio.";

const line = EXCUSE.trim();
// Count code points (not UTF-16 units) so the check matches the gate's
// "1 to 200 characters" rule even for characters outside the BMP.
const len = [...line].length;
if (len < 1 || len > 200) {
  throw new Error(`entry must be 1-200 chars, got ${len}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
console.log(line);
