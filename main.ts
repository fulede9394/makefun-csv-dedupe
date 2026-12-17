// Emits the entry: a short Node program (main.mjs) that deduplicates CSV rows.
// One read, one pass, one Set of whole lines, one write.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The single input file: /input/<id>.in -> /output/<id>.out
const name = readdirSync("/input").find((f) => f.endsWith(".in"));
const lines = readFileSync(join("/input", name), "utf8").split("\\n");
if (lines.at(-1) === "") lines.pop(); // ignore one trailing empty line

const [header, ...rows] = lines;
const seen = new Set();
const kept = header === undefined ? [] : [header];
for (const row of rows) {
  // One lookup per row: add() returns the set, so a size change means new.
  if (seen.size !== seen.add(row).size) kept.push(row);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", name.replace(/\\.in$/, ".out")), kept.join("\\n") + (kept.length ? "\\n" : ""));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), program);
console.log(`entry.txt: ${program.length} chars`);
