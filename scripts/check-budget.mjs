// Fails when the built CSS or JS is over budget (gzip). No dependencies.
// Usage: node scripts/check-budget.mjs [publicDir]   (default: public)
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const dir = process.argv[2] || "public";
const BUDGET = { css: 12 * 1024, js: 3 * 1024 };

if (!existsSync(dir)) {
  console.error(`check-budget: ${dir} not found, build the site first`);
  process.exit(2);
}

function files(sub, ext) {
  const d = join(dir, sub);
  if (!existsSync(d)) return [];
  return readdirSync(d)
    .filter((f) => f.endsWith(ext))
    .map((f) => join(d, f));
}

const gz = (f) => gzipSync(readFileSync(f), { level: 9 }).length;
const kb = (n) => (n / 1024).toFixed(2) + " KB";

let failed = false;
for (const [kind, limit] of Object.entries(BUDGET)) {
  const list = files(kind, "." + kind);
  const total = list.reduce((sum, f) => sum + gz(f), 0);
  const over = total > limit;
  if (over || list.length === 0) failed = true;
  console.log(
    `${kind.toUpperCase()}: ${kb(total)} gzip of ${kb(limit)} (${list.length} file${list.length === 1 ? "" : "s"})` +
      (list.length === 0 ? " NO FILES FOUND" : over ? " OVER BUDGET" : " ok"),
  );
}

// Information only: font payload on disk.
const fonts = [];
(function walk(d) {
  if (!existsSync(d)) return;
  for (const name of readdirSync(d)) {
    const p = join(d, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".woff2")) fonts.push([p.slice(dir.length + 1), statSync(p).size]);
  }
})(join(dir, "fonts"));
for (const [p, size] of fonts) console.log(`  font ${p} ${kb(size)}`);

process.exit(failed ? 1 : 0);
