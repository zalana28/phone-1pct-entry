// Phone at 1%: The Funniest Excuse — make.fun text entry.
// Writes the entry text to /output/entry.txt (OUTPUT_PATH overrides),
// and best-effort beside this script too.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TEXT = "I'm at 1% because you ignored my 20% warning, opened 47 tabs, and called it 'just checking one thing' — tell my charger I loved her.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

function main(): void {
  validate(TEXT);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, TEXT + "\n", "utf8");
  try {
    const beside = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
    if (beside !== outputPath) writeFileSync(beside, TEXT + "\n", "utf8");
  } catch {
    // Best effort only; the /output copy above is the deliverable.
  }
  console.log(TEXT);
  console.log(`(${TEXT.length} characters)`);
}

main();
