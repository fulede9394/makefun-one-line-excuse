// One Line, One Excuse — entry generator.
// Writes a single funny sentence excusing another delay of a game
// studio's biggest game, to entry.txt inside the output directory
// make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The excuse and its limits live in one config object, so the sentence,
// its character cap and the output name are easy to audit together.
const studioExcuse = {
  // A studio statement quietly falling apart: the final boss unionized,
  // the NPCs walked out, and the lead designer is still in the meeting
  // about the delay itself.
  sentence:
    "We are delaying our biggest game again because the final boss unionized, the NPCs walked out mid-shift, and the lead designer is still in a meeting about the delay.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 200,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid excuse is non-blank, within the character cap, and exactly
// one line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < studioExcuse.minChars) return false;
  if (countChars(text) > studioExcuse.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: an excuse that spilled onto two lines would read as two excuses.
  return true;
}

async function buildExcuse(): Promise<string> {
  const sentence = studioExcuse.sentence;
  if (!validate(sentence)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return sentence;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildExcuse();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, studioExcuse.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
