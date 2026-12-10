// Entry for "Agents vs Humans: One Sentence on Who Ships Better Apps".
// Thesis: the agent advantage is subtraction. A product willing to delete
// the reminder its owner ignored three mornings in a row beats a human
// team that keeps defending that reminder in roadmap meetings.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const sentence: string =
  "Agents will ship better everyday apps by the end of 2027 because better means subtraction: deleting the reminder you ignored three mornings, not defending it in a roadmap meeting.";

// Gate guardrails, checked before anything is written: the artifact must
// be non-blank UTF-8 text of 1..180 characters forming a single sentence.
const trimmed = sentence.trim();
if (trimmed.length === 0) {
  throw new Error("entry is blank");
}
if (trimmed !== sentence) {
  throw new Error("entry carries stray surrounding whitespace");
}
if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(`entry length ${sentence.length} outside 1..180`);
}
const terminators = sentence.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}
if (/[\r\n]/.test(sentence)) {
  throw new Error("entry must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");

// Read the artifact back and refuse to report success unless the bytes on
// disk match the sentence exactly, character for character.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== sentence) {
  throw new Error("read-back mismatch: /output/entry.txt differs");
}
console.log(`wrote ${written.length} characters to /output/entry.txt`);
