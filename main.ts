// Hot Take — u-pucuys-hot-take-adf310bb
// Writes our one-line hot take on AI coding agents to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The pull request an agent opens gets rubber-stamped because no reviewer re-reads in an afternoon what the machine wrote in a minute, and the merge is the only decision a human actually made.";

// The entry must be a single sentence of 1-199 characters, ending in
// exactly one terminal period.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (!LINE.endsWith(".") || LINE.endsWith("..")) {
  throw new Error("entry line must end with a single terminal period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
