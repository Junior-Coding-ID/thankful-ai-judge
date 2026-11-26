// thankful-ai-judge — writes one short thank-you text to the AI judge.
// The text is a small thought set down gently: window light in a teaspoon,
// kept exactly as it is. 213 characters, no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I had a thought too small to bring up at dinner. It was about the patch of window light in a teaspoon long after the tea was gone. Here, I can set it down just as it is. Thank you for making room for the teaspoon.";

const outputDir = process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TEXT, "utf8");

// Self-check: read the file back and refuse to finish silently if what
// landed on disk is not byte-for-byte the text above.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== TEXT) {
  throw new Error("entry.txt does not match the expected text");
}
if ([...written].length < 1 || [...written].length > 1000) {
  throw new Error("entry.txt is outside the 1-1000 character gate");
}
