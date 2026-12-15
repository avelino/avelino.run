// Fails when the built CSS or JS is over budget (gzip) or a woff2 outside the allowlist ships. No dependencies.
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

// A post loads Newsreader roman, Inter and JetBrains Mono, plus Newsreader italic
// when the dek or emphasis is on the page. Anything else under fonts/ is a mistake.
const ALLOWED_FONTS = new Set([
  "newsreader/newsreader-latin-opsz-normal.woff2",
  "newsreader/newsreader-latin-ext-opsz-normal.woff2",
  "newsreader/newsreader-latin-wght-italic.woff2",
  "newsreader/newsreader-latin-ext-wght-italic.woff2",
  "inter/inter-latin-wght-normal.woff2",
  "inter/inter-latin-ext-wght-normal.woff2",
  "jetbrains-mono/jetbrains-mono-latin-wght-normal.woff2",
  "jetbrains-mono/jetbrains-mono-latin-ext-wght-normal.woff2",
]);

// Font payload on disk.
const fonts = [];
(function walk(d) {
  if (!existsSync(d)) return;
  for (const name of readdirSync(d)) {
    const p = join(d, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith(".woff2")) fonts.push([p.slice(dir.length + 1), statSync(p).size]);
  }
})(join(dir, "fonts"));
for (const [p, size] of fonts) {
  const ok = ALLOWED_FONTS.has(p.slice("fonts/".length));
  if (!ok) failed = true;
  console.log(`  font ${p} ${kb(size)}${ok ? "" : " NOT ALLOWED"}`);
}

const size = (name) => fonts.find(([p]) => p === "fonts/" + name)?.[1] ?? 0;
const latin = ["newsreader/newsreader-latin-opsz-normal", "inter/inter-latin-wght-normal", "jetbrains-mono/jetbrains-mono-latin-wght-normal"]
  .map((n) => size(n + ".woff2"))
  .reduce((a, b) => a + b, 0);
const italic = size("newsreader/newsreader-latin-wght-italic.woff2");
console.log(`latin payload of a post: ${kb(latin)}, ${kb(latin + italic)} with italic`);

process.exit(failed ? 1 : 0);
