// One Line: The Moon's Review of Earth
// The Moon's one concrete gift nobody thanks it for: tidal braking
// stretched Earth's day from about six hours to twenty-four.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "I stretched your day from six hours to twenty-four; you spent the extra eighteen on meetings, then said there's no time to look up.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", review, "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable;
  // the printed line below is the same entry.
}

console.log(review);
