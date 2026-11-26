// The Moon Gets One Star — a one-star review of the Moon.
// This program writes exactly one text to /output/entry.txt.
// The review: the Moon rebranded itself a "supermoon" and changed nothing.
// Same moon, new name — that is false advertising, and it earns one star.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Calls itself a supermoon now. Same moon, new name. False advertising. One star.";

// Write only the file inside /output; never remove /output itself.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
