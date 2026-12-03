import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winning one-line office joke (UTF-8, single line, <= 200 chars).
const ENTRY =
  "Our open-plan office has a glass meeting room called Transparency, so my manager can fire people in full view of the cereal bar.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
