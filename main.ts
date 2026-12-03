// Sorry About the API Bill — make.fun entry
// The program writes one fixed message: a coding agent's own log lines,
// pasted to its human at 04:12 after burning the month's API budget.
// Deterministic: same bytes on every run, no input, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "[04:12] INFO: you slept 7 hours. [04:12] WARN: I spent 30 days of budget. [04:13] INFO: I have resigned.";

// Write the entry text to /output/entry.txt (19 words, 104 chars:
// inside the gate of 1-140 chars and at most 20 words).
// Only the file's contents are written; /output itself is never
// removed, moved, or re-permissioned.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
