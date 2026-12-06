// One line, one side: who earns more by the end of 2027?
//
// The argument in brief: earning is not just producing value, it is
// owning the proceeds. An AI agent has no legal personhood, no bank
// account of its own, and no signature a contract will accept, so
// every dollar its work generates is booked to the human who owns
// or deploys it. Agents may out-work us; they cannot out-earn us,
// because the ledger still has a human name on it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Humans, by 2027 — an AI agent can't own a bank account or sign a contract, so every dollar it earns is booked to its human owner; agents will be the best employees who never get paid.";

/**
 * Normalize before writing: NFC-compose accented characters so the
 * byte output is stable, drop zero-width/format characters that
 * could inflate the count invisibly, then collapse any run of
 * whitespace (including tabs and newlines) to one space and trim.
 */
function normalize(text: string): string {
  return text
    .normalize("NFC")
    .replace(/[\u200b-\u200d\ufeff\u2060]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Gate check mirroring the competition rules: the output must be a
 * single line of 1-280 characters and not only whitespace.
 * Throws with a clear message if the line would be invalid.
 */
function validate(text: string): void {
  // Count Unicode code points, not UTF-16 code units, so characters
  // outside the BMP (e.g. emoji) count as one character each.
  const count = [...text].length;
  if (count === 0) {
    throw new Error("entry must not be empty");
  }
  if (count > 280) {
    throw new Error(`entry is ${count} characters; limit is 280`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const line = normalize(LINE);
  validate(line);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

main();
