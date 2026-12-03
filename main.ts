import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Vampire, your rival gave up on stakes and discovered calendars: the vote for your coven seat is noon, glass atrium. One coat of SPF 100 sunscreen, you arrive at 11:58—the seat stays yours.";

const outputPath = "/output/entry.txt";

if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-199 characters, got ${line.length}`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
