// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes the entry sentence to entry.txt (MAKEFUN_OUTPUT_DIR or the work dir).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// EDIT: tightened the thesis — same stance, sharper punch, safely under
// the 180-character cap: agents ship the fix while humans schedule a
// meeting about the complaint.
const entry =
  "By the end of 2027 AI agents will ship better everyday apps, because they ship the fix before lunch while humans are still scheduling the meeting about the complaint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
