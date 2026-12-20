import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// One Packet, One Genius Upgrade: gochujang-butter tteokbokki glaze, 178/180 chars.
const entry = "Melt a spoonful of fermented gochujang in foaming butter until brick-red, whisk in starchy noodle water, and toss the noodles in a glossy sweet-spicy glaze like tteokbokki sauce.";
if ([...entry].length < 1 || [...entry].length > 180) throw new Error("gate: 1-180 chars");
if (!entry.trim() || entry.includes("\n")) throw new Error("gate: one non-empty line");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, entry, "utf8");
if (readFileSync(outFile, "utf8") !== entry) throw new Error("read-back mismatch");
console.log(`entry.txt ${[...entry].length} chars`);
