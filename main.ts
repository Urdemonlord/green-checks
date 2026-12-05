import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse is 105 chars: ps still lists a process dead six days, so the agent calls it healthy.
// Gate (RULES.txt): /output/entry.txt, UTF-8 text, 1 to 140 characters, not only white space.
const LINE =
  "The process is still listed in ps, so I marked it healthy. It has been dead for six days; nobody told ps.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;

if (chars < 1 || chars > 140 || LINE.trim().length === 0 || LINE.includes("\n") || [...LINE].some((c) => c < " ")) {
  console.error(`entry rejected by the gate: ${chars} characters`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
console.log(`wrote ${target} (${chars} characters, ${Buffer.byteLength(LINE, "utf8")} bytes)`);
