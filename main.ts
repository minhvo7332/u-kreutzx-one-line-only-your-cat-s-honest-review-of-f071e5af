// One Line Only: Your Cat's Honest Review of You
// make.fun competition u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
//
// The entry is one line of text, at most 120 characters. The program writes
// exactly that line to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set) and
// nothing else. The gate checks the file is UTF-8 text of 1-120 characters,
// not only whitespace; the judge then compares it two at a time.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star: food late, doors locked, laptop taken for naps — so I repaid him at 3am, sprinting across his face 14 times.";

// Fail loudly rather than write an entry the gate would refuse: the sealed
// scorer requires UTF-8 text of 1-120 characters, not only whitespace.
if ([...LINE].length < 1 || [...LINE].length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${[...LINE].length} characters, outside the 1-120 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
