import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  'I jammed five minutes before your deadline because page three still says "INSERT REAL NUMBERS" in bold; I\'m not ruining your meeting, I\'m giving you an alibi.';

const MAX_CHARS = 200;
const charLength = [...entry].length;
if (!entry.trim() || /[\r\n]/.test(entry) || /https?:\/\//i.test(entry) || charLength > MAX_CHARS) {
  throw new Error(`Invalid printer defence (${charLength} chars)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
