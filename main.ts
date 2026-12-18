// Day three status update, filed without optimism.
// The original estimate was five minutes. The estimate has
// since acquired a subtask, a dependency, and a shared
// understanding that neither of us is the blocker.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 160;

const STATUS =
  "Status: my five-minute task has spawned its own five-minute " +
  "task, and we are both on day three pretending the other is " +
  "the blocker.";

function oneLine(text: string): string {
  return text.split(/\s+/).filter(Boolean).join(" ");
}

function checkStatus(text: string): string {
  const line = oneLine(text);
  if (!line) throw new Error("status update is empty");
  if (line.includes("\n")) throw new Error("status must be one line");
  if (line.length > LIMIT) {
    throw new Error(`status is ${line.length} chars, limit ${LIMIT}`);
  }
  if (!line.toLowerCase().includes("day three")) {
    throw new Error("status forgot which day it is");
  }
  if (!line.toLowerCase().includes("five-minute")) {
    throw new Error("status forgot the original estimate");
  }
  return line;
}

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return dir ? dir : "/output";
}

function fileReport(line: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, line + "\n", "utf8");
  return path;
}

function main(): void {
  const line = checkStatus(STATUS);
  const path = fileReport(line);
  console.log(line);
  console.log(`wrote ${line.length} chars to ${path}`);
}

main();
