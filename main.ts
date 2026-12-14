// One Line, Real Laughs: Life With AI Assistants — entry (Node 22).
// Total recall, exactly one blind spot, apology in bullet points.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My AI assistant remembers everything except the one thing I asked it to remember, then apologizes in bullet points.";

// Gate guard: UTF-8 text of 1-140 characters, one line.
if (LINE.trim().length === 0 || LINE.length > 140) {
  throw new Error(`entry.txt would fail the gate: ${LINE.length} characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry.txt would fail the gate: not one line");
}
if (!LINE.includes("bullet points")) {
  throw new Error("entry.txt would fail the brief: bullet beat missing");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output"; // judge reads entry.txt here
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
