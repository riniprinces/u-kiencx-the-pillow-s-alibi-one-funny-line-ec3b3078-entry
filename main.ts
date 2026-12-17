/**
 * The Pillow's Alibi — a single line of courtroom testimony.
 *
 * The defendant is a pillow. Its defence rests on three facts only a
 * pillow could testify to: it went flat, it got hot on both sides,
 * and its owner flipped it over anyway and asked for five more minutes.
 * The plea comes first, the evidence follows, and the pancake lands last.
 */
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;
const OUTPUT_PATH = "/output/entry.txt";

/** The pillow's testimony, assembled clause by clause. */
function testimony(): string {
  const plea = "I plead not guilty:";
  const evidence = "I went flat, got hot on both sides,";
  const betrayal =
    "and they still flipped me like a pancake and ordered five more minutes.";
  return [plea, evidence, betrayal].join(" ");
}

/** Guard the gate: one non-empty line, at most 160 characters. */
function checkGate(line: string): void {
  if (line.trim().length === 0) throw new Error("line is empty");
  if (line.includes("\n")) throw new Error("line must be a single line");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, limit is ${MAX_CHARS}`);
  }
}

function main(): void {
  const line = testimony();
  checkGate(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, `${line}\n`, "utf8");
  console.log(line);
  console.log(`wrote ${line.length}/${MAX_CHARS} characters to ${OUTPUT_PATH}`);
}

main();
