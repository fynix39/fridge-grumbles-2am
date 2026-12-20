import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge kept the cilantro past its Tuesday promise; at 2 AM it
// announces the verdict itself: soup now, and no thanks required.
const line =
  "It's 2 AM. That cilantro in my crisper you swore you'd use Tuesday? Soup now. You're welcome.";

// Gate: 1-139 characters (counted by code point, so astral characters
// cannot slip past a UTF-16 length check), one line, not only
// whitespace, and no leading/trailing whitespace padding the count.
function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 139) {
    throw new Error(`entry must be 1-139 chars, got ${chars}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading/trailing whitespace");
  }
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
const payload = Buffer.from(line + "\n", "utf8");
writeFileSync(outPath, payload);
chmodSync(outPath, 0o644);

// Read back as raw bytes and require an exact match, so encoding or
// newline translation can never silently alter the judged file.
if (!readFileSync(outPath).equals(payload)) {
  throw new Error("read-back mismatch: entry.txt is not byte-identical");
}

console.log(line);
