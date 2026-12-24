// Fails when the built HTML has JSON-LD that is not a JSON object, a page without canonical or a relative og:image. No dependencies.
// Usage: node scripts/check-seo.mjs [publicDir]   (default: public)
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2] || "public";

if (!existsSync(dir)) {
  console.error(`check-seo: ${dir} not found, build the site first`);
  process.exit(2);
}

// Tag body that may hold ">" inside quoted values.
const ATTRS = `((?:[^>"']|"[^"]*"|'[^']*')*)`;
const SCRIPT = new RegExp(`<script\\b${ATTRS}>([\\s\\S]*?)</script>`, "gi");
const TAG = new RegExp(`<(meta|link)\\b${ATTRS}>`, "gi");
const ATTR = /([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;

// Minified output drops the quotes, so read attributes one by one.
function attributes(source) {
  const out = {};
  for (const [, name, double, single, bare] of source.matchAll(ATTR)) {
    out[name.toLowerCase()] = double ?? single ?? bare ?? "";
  }
  return out;
}

function jsonLdError(body) {
  const text = body.trim();
  if (!text.startsWith("{")) return "JSON-LD is not an object";
  try {
    JSON.parse(text);
  } catch (err) {
    return `JSON-LD does not parse: ${err.message}`;
  }
  return null;
}

function check(html) {
  const errors = [];
  const markup = html.replace(SCRIPT, (_, attrs, body) => {
    if (attributes(attrs).type === "application/ld+json") {
      const error = jsonLdError(body);
      if (error) errors.push(error);
    }
    return "";
  });

  let canonical = false;
  for (const [, tag, attrs] of markup.matchAll(TAG)) {
    const a = attributes(attrs);
    if (tag.toLowerCase() === "link" && a.rel === "canonical" && a.href) canonical = true;
    if (a.property === "og:image" && !/^https?:\/\//.test(a.content || "")) {
      errors.push(`relative og:image "${a.content || ""}"`);
    }
  }
  if (!canonical) errors.push("missing canonical");
  return errors;
}

let pages = 0;
const failures = [];
for (const name of readdirSync(dir, { recursive: true })) {
  if (!name.endsWith(".html")) continue;
  let html;
  try {
    html = readFileSync(join(dir, name), "utf8");
  } catch (err) {
    if (err.code === "EISDIR") continue;
    throw err;
  }
  // Verification files served as .html are not pages.
  if (!/<(html|head)\b/i.test(html)) continue;
  pages++;
  for (const error of check(html)) failures.push(`${name}: ${error}`);
}

for (const failure of failures) console.error(failure);
console.log(`check-seo: ${pages} pages, ${failures.length} problem${failures.length === 1 ? "" : "s"}`);

process.exit(failures.length || pages === 0 ? 1 : 0);
