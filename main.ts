import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Never claim done without proof: reproduce the problem, apply the fix, rerun the tests, and paste the passing output.\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
