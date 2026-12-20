import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line complaint in the fridge's own voice: a decade of unnamed
// containers, each one a funeral it hosts alone at 38 degrees.
const line =
  "Ten years of unnamed containers, each a funeral I host alone at 38 degrees. You don't send flowers. You send more.";

// Gate: 1-139 chars, a single line, not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 139) {
  throw new Error(`entry must be 1-139 chars, got ${charCount}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const payload = line + "\n";
writeFileSync(outPath, payload, "utf8");
chmodSync(outPath, 0o644);

// Read back and require byte-identical content.
const readBack = readFileSync(outPath);
if (!readBack.equals(Buffer.from(payload, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical");
}

console.log(line);
