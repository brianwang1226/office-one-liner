import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Office One-Liner Open: one office joke. A chair that sinks two
// centimetres a minute, a meeting at floor level, and Facilities with the
// least helpful reply in the building. Revised 17:20 run: the quote is the
// kicker — five words, no explanation, the joke lands and stops.
const line = "My chair sinks two centimetres a minute. By the afternoon meeting I am presenting from floor level. Facilities replied: \"Have you tried standing?\"";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line);
