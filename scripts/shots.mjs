// Full page screenshots of the built site, for a visual check by eye.
// Not a dependency and not part of the Netlify build: it needs playwright-core
// installed globally (or reachable through NODE_PATH) and a Chromium to drive.
//
//   hugo -d public
//   NODE_PATH=$(npm root -g) node scripts/shots.mjs <outdir> [publicDir]
//
// CHROME_PATH points at a Chromium binary when playwright has no browser of its own.
// Shots: home, archive, a long post and a tag page, light and dark, at 1280px and 390px.
import { createReadStream, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";

const out = process.argv[2];
const pub = process.argv[3] || "public";
if (!out) {
  console.error("usage: node scripts/shots.mjs <outdir> [publicDir]");
  process.exit(2);
}
if (!existsSync(join(pub, "index.html"))) {
  console.error(`shots: ${pub}/index.html not found, build the site first`);
  process.exit(2);
}

let chromium;
try {
  chromium = createRequire(import.meta.url)("playwright-core").chromium;
} catch {
  console.error("shots: playwright-core not found. Install it globally and run with NODE_PATH=$(npm root -g).");
  process.exit(1);
}

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
};

const server = createServer((req, res) => {
  let p = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (p.includes("..")) p = "/";
  let file = join(pub, p);
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
  if (!existsSync(file)) {
    res.writeHead(404).end("not found");
    return;
  }
  res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
  createReadStream(file).pipe(res);
});

// The largest page that is neither a list nor a taxonomy stands in for "a long post".
const lists = new Set(["blog", "quote", "foss", "tags", "categories", "series", "about", "projects"]);
function longPost() {
  let best = ["", 0];
  for (const d of readdirSync(pub)) {
    const f = join(pub, d, "index.html");
    if (lists.has(d) || !existsSync(f)) continue;
    const size = statSync(f).size;
    if (size > best[1]) best = [d, size];
  }
  return `/${best[0]}/`;
}

// The tag with the most pages is the one worth looking at.
function busyTag() {
  const dir = join(pub, "tags");
  const tags = existsSync(dir) ? readdirSync(dir).filter((d) => existsSync(join(dir, d, "index.html"))) : [];
  tags.sort((a, b) => statSync(join(dir, b, "index.html")).size - statSync(join(dir, a, "index.html")).size);
  return `/tags/${tags[0] || ""}/`;
}

const pages = { home: "/", archive: "/blog/", post: longPost(), tag: busyTag() };
const sizes = { desktop: { width: 1280, height: 900 }, mobile: { width: 390, height: 844 } };

mkdirSync(out, { recursive: true });
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}`;

let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    args: ["--no-sandbox"],
  });
} catch (e) {
  console.error(`shots: could not start a browser (${e.message.split("\n")[0]}). Set CHROME_PATH to a Chromium binary.`);
  server.close();
  process.exit(1);
}
let failed = 0;
try {
  for (const [scheme, theme] of [["light", "light"], ["dark", "dark"]]) {
    for (const [sizeName, viewport] of Object.entries(sizes)) {
      const ctx = await browser.newContext({ viewport, colorScheme: scheme });
      const page = await ctx.newPage();
      for (const [name, path] of Object.entries(pages)) {
        const file = join(out, `${name}-${theme}-${viewport.width}.png`);
        try {
          await page.goto(base + path, { waitUntil: "networkidle" });
          await page.evaluate(() => document.fonts.ready);
          await page.screenshot({ path: file, fullPage: true });
          console.log(file);
        } catch (e) {
          failed++;
          console.error(`shots: ${sizeName} ${theme} ${path}: ${e.message.split("\n")[0]}`);
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
process.exit(failed ? 1 : 0);
