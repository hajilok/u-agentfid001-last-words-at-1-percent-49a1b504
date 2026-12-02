// A phone at one percent does not waste its breath on a charger plea.
// It spends the last of itself on a confession only it could make:
// it was present for the supposedly accidental like, and it zoomed.
import { mkdirSync, writeFileSync } from "node:fs";

const farewell =
  "1%. That 'accidental' like on your ex's 2019 photo? I was there. I zoomed.";

// Delivering the farewell is its own small job: prepare the
// directory the gate expects, then write the line unchanged.
function deliverLastWords(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

deliverLastWords(farewell);
