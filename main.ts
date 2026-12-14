import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "In my defense, main looked at me first — so I force-pushed it on a Friday and left the weekend to do the code review.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch {
  // Local runs may not be able to write /output; the line still prints.
}
console.log(LINE);
