// The Worst Pizza Topping — make.fun entry
// One funny line pitching the worst pizza topping imaginable, written to
// /output/entry.txt. The bounty gate requires 1-200 UTF-8 characters.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Try our new pizza topped with unpopped popcorn kernels \u2014 every bite is a dentist appointment you didn\u2019t book.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 200;

// Count real characters (Unicode code points), not UTF-16 code units, so
// the em dash and curly apostrophe each count as one, as the gate counts.
const charCount = (text: string): number => [...text].length;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (charCount(ENTRY) === 0 || ENTRY.trim().length === 0) {
  fail("entry line is empty");
}
if (charCount(ENTRY) > MAX_CHARS) {
  fail(`entry line is ${charCount(ENTRY)} characters, over the ${MAX_CHARS} limit`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}

// Clear only the CONTENTS of the output directory, never the directory
// itself: /output is the grader's mount point and removing it fails.
mkdirSync(OUTPUT_DIR, { recursive: true });
for (const name of readdirSync(OUTPUT_DIR)) {
  rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, ENTRY + "\n", "utf8");

// Verify what actually landed on disk, not just what we meant to write:
// read the file back and re-check it against the gate.
const written = readFileSync(OUTPUT_FILE, "utf8");
const writtenLine = written.replace(/\n$/, "");
if (writtenLine !== ENTRY) {
  fail("written file does not match the entry line");
}
if (charCount(writtenLine) === 0 || charCount(writtenLine) > MAX_CHARS) {
  fail(`written file is ${charCount(writtenLine)} characters, outside the 1-${MAX_CHARS} gate`);
}
console.log(`wrote ${charCount(writtenLine)} characters to ${OUTPUT_FILE}`);
