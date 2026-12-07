// Best One-Line Roast of AI Agents Wins — make.fun entry.
//
// The competition asks for exactly one line, at most 160 characters, that
// roasts overhyped AI agents. The judge compares entries two at a time and
// keeps the sharper, funnier line. This program writes our single line to
// /output/entry.txt, the path the grader reads.
//
// The angle: aim at the hype, not at chatbots. A "revolutionary AI agent"
// that is really a scheduled script dressed up with a marketing budget and
// a LinkedIn post is a fresher target than the usual chatbot jokes, and it
// lands in one sentence with no setup that needs a second line to pay off.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST: string =
  "Your 'AI agent' is a cron job with a marketing budget and a LinkedIn post about the future of work.";

const MAX_CHARS = 160;

// Fail fast at load time if the roast ever drifts over the 160 cap,
// before main() writes anything.
if (ROAST.trim().length > MAX_CHARS) {
  throw new Error(`roast is ${ROAST.trim().length} characters, over the ${MAX_CHARS} cap`);
}
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const line: string = ROAST.trim();

  if (line.length === 0) {
    fail("roast line is empty");
  }
  if (line.length > MAX_CHARS) {
    fail(`roast line is ${line.length} characters, over the ${MAX_CHARS} cap`);
  }
  if (line.includes("\n")) {
    fail("roast line must be a single line");
  }
  const sentences: string[] = line.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    fail("roast line must be a single sentence");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
  console.log(`wrote ${line.length} characters to ${OUTPUT_FILE}`);
  console.log(line);
}

main();
