// oneliner-solcall-entry — make.fun bounty
// u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
// Writes one two-sentence SOL price call for tomorrow (Sat 5 Dec 2026)
// to $MAKEFUN_OUTPUT_DIR/entry.txt
// (grader runs with MAKEFUN_OUTPUT_DIR=/output, cwd=/, read-only /bot).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, built to the judge brief in priority order:
// 1) concrete SOL prediction for tomorrow + thesis + invalidation
// 2) tight range $64-$70, not a vague direction
// 3) real driver: 3 Dec flush to $62.35 shook out leverage, BTC reclaimed $55k
// 4) checkable invalidation: a daily close below $62.35
// 5) two sentences, reads at once.
// Grounded facts (4 Dec ~14:10 UTC): SOL ~$66.70-67.20; Dec 3 close $68.76;
// Dec 2 close $70.55; Dec 4 range $62.61-70.68; -9% over 7d, -25% over 1mo.
const LINE =
  "SOL closes tomorrow, Saturday 5 December, in the $64–$70 range: after the 3 December flush to $62.35 shook out leverage and BTC reclaimed $55,000, an oversold bounce has room to hold above the flush low. Wrong if SOL closes below $62.35 — that breaks the bounce and reopens the flush.";

// Gate self-check: the scorer only accepts 1-300 chars, non-blank.
// Fail loudly here instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 300 || LINE.trim() === "") {
  throw new Error(`entry invalid: ${chars} chars, must be 1-300`);
}
// Judge criterion 5: the call must stay inside one or two sentences.
// Count sentence-ending periods (the $ amounts carry decimals, so only
// count a period followed by a space or the end of the string).
const sentences = LINE.split(/\.(?=\s|$)/).filter((s) => s.trim() !== "").length;
if (sentences < 1 || sentences > 2) {
  throw new Error(`entry invalid: ${sentences} sentences, must be 1-2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Read back and verify the file is byte-identical to the entry text.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error(`entry.txt round-trip mismatch`);
}
console.log(`Wrote ${chars} chars (${sentences} sentences) to ${outPath}`);
