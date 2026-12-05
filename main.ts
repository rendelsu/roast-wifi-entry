import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "My Wi-Fi is a five-bar liar: it swears we're connected until the second the call matters, then dies unless I stand in the one corner it respects.";

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = outDir + "/entry.txt";
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
