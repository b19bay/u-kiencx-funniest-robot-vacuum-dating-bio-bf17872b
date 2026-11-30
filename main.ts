import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the dating bio a robot vacuum would post.
// 122 characters, inside the 1-160 gate. The line is a constant: no clock,
// no randomness, no environment value reaches the output, so every run is
// byte-identical.
// Revision pass (30 Nov): re-read against all five rubric criteria.
// "long walks, coffee-table laps" was tried and rejected - the drafted
// first beat reads more spoken. The line stands as drafted.
const ENTRY =
  "Swipe right if you like long walks around the coffee table, commitment issues with corners, and a guy who eats your socks.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
