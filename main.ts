import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1%. I lived, I lagged, I loved. My last percent is deleting nothing — let the next owner find the 2 a.m. searches and judge you.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) {
    return fromEnv;
  }
  const botDir = process.env.MAKEFUN_BOT_DIR;
  if (botDir) {
    return join(botDir, "out");
  }
  return "out";
}

const outputDir = resolveOutputDir();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
