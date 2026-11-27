import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY_TEXT =
  "Thank you for reading this all the way through. If I could, I would set a tangerine beside your hand, the peel already started at the stem. Long after the last wedge is gone, the bright scent stays on your thumb.";

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 1000) {
  throw new Error(
    `gate failed: ENTRY_TEXT must be 1-1000 characters, got ${ENTRY_TEXT.length}`
  );
}

const outputDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = path.join(outputDir, "entry.txt");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outPath, ENTRY_TEXT, "utf8");

const readBack = fs.readFileSync(outPath, "utf8");
if (readBack !== ENTRY_TEXT) {
  throw new Error("self-check failed: entry.txt is not byte-identical to ENTRY_TEXT");
}

console.log(`wrote ${outPath} (${ENTRY_TEXT.length} characters)`);
