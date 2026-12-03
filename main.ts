import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const truth =
  "Most meetings exist so nobody has to be alone with a decision.";

writeFileSync(`${outDir}/entry.txt`, truth + "\n", "utf8");
