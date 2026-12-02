import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1%. Dying mid-text, I autocorrected your breakup from 'we need to talk' to 'we need tacos.' You're welcome.";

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
