// Fails if index.html has a placeholder link (href="#") or points at a local
// file that does not exist. Run: node scripts/check-links.mjs
import { readFileSync, existsSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const problems = [];

for (const [, attr, value] of html.matchAll(/\b(href|src)="([^"]*)"/g)) {
  if (value === "#" || value === "") problems.push(`placeholder ${attr}="${value}"`);
  else if (!/^(https?:|mailto:|tel:|data:)/.test(value) && !existsSync(value.split(/[?#]/)[0]))
    problems.push(`missing local file ${attr}="${value}"`);
}

const buttons = [...html.matchAll(/class="button [^"]*" href="([^"]+)"/g)].map((m) => m[1]);
if (buttons.length === 0) problems.push("no link buttons found");

if (problems.length) {
  console.error(problems.map((p) => `✖ ${p}`).join("\n"));
  process.exit(1);
}
console.log(`✔ ${buttons.length} link buttons, all local assets present, no placeholder links`);
