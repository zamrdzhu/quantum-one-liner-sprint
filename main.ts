import { mkdirSync, writeFileSync } from "node:fs";

// One funny line, spoken by a quantum computer about its own superposition.
const LINE =
  "My therapist says I have commitment issues; I told her I'm in superposition and can't collapse until somebody observes me.";

if (LINE.length === 0 || LINE.length > 280 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
