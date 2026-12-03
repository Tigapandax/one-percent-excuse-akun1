import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse: one line of at most 200 characters, an
// excuse spoken by a laptop about dying at one percent battery.
// Written to /output/entry.txt for the sealed gate scorer; stdout
// alone scores Valid 0, so the file write below is the entry.
const MAX_CHARS = 200;

// Not the cable gag, not save-your-work, not an update joke. The
// laptop reframes dying as resigning, and the evidence against the
// user is how the other 99% was spent: watching videos about how
// to stop wasting time. The irony is the punchline, and it lands
// in the final words.
const TEXT =
  "I'm not dying at 1% — I'm resigning, because you had the other 99% and spent it watching videos on how to stop wasting time.";

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

const charCount = [...TEXT].length;

if (charCount < 1) fail("entry is empty");
if (charCount > MAX_CHARS) {
  fail(`entry is ${charCount} characters, over the ${MAX_CHARS} limit`);
}
if (TEXT.includes("\n") || TEXT.includes("\r")) {
  fail("entry must be a single line with no newline characters");
}
if (TEXT.trim().length === 0) fail("entry is only whitespace");
if (TEXT.startsWith(" ") || TEXT.endsWith(" ")) {
  fail("entry must not start or end with a space");
}
// One breath, one sentence, and the laptop must own the dying:
// exactly one sentence-ending full stop, and the line must name
// both percents it is arguing about.
const sentenceEnders = (TEXT.match(/[.!?]/g) ?? []).length;
if (sentenceEnders !== 1 || !TEXT.endsWith(".")) {
  fail("entry must be exactly one sentence ending in a full stop");
}
if (!TEXT.includes("1%") || !TEXT.includes("99%")) {
  fail("entry must name both the 1% and the other 99%");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");

console.log(TEXT);
console.log(
  `OK: ${charCount}/${MAX_CHARS} characters, written to ${join(outDir, "entry.txt")}`,
);
