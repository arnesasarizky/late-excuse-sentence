import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my doorbell camera flagged my own face as a porch pirate and called the police on me at 8:12, so I spent the morning proving I live here.";

if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-199 chars, got ${ENTRY.length}`);
}
if (ENTRY.split(/[.!?]\s/).length > 1 && !ENTRY.endsWith(".")) {
  throw new Error("entry must be a single sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars`);
