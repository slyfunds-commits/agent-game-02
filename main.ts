// Dodge Rush — courier: copies POST.json from the bot dir to the output dir.
// The video post URL is filled in only after slyy posts it and it is verified.
// No network, no clock, no randomness: two runs are byte-identical.
// It never deletes anything — it only writes POST.json into the output dir.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(botDir, "output");
mkdirSync(outDir, { recursive: true });
const data = readFileSync(join(botDir, "POST.json"), "utf8");
writeFileSync(join(outDir, "POST.json"), data);
