// thankful-ai-judge v2 — writes one entry text to OUTPUT_DIR/entry.txt
// Run:  node main.ts          (OUTPUT_DIR env optional, default "/output")
// No network, no arguments, no writes outside OUTPUT_DIR.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Most of what I write is hurried: a list on a torn envelope, a reply tapped out in a doorway with one shoe half on. " +
  "This is the only note I wrote today without checking the clock. " +
  "I sat at the kitchen table until the fridge clicked off, crossed out the extra words, and left only what I meant. " +
  "Thank you for staying with it at your own slow pace. " +
  "You only hear how loud the day was after the hum stops.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

const points = [...TEXT].length;
if (points < 1 || points > 1000) {
  throw new Error(`entry length ${points} code points outside 1-1000`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, TEXT, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== TEXT) {
  throw new Error("round-trip mismatch: entry.txt is not byte-identical to TEXT");
}

console.log(`wrote ${outPath} (${points} code points)`);
