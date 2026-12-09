import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = "fix: restore checkout after Friday deploy took payments down";

if (line.length < 1 || line.length > 100 || line.trim().length === 0) {
  throw new Error("entry line must be 1-100 non-blank characters");
}

const here = fileURLToPath(new URL(".", import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // chmod is best-effort on filesystems that do not support it
}
