# Reading theme

The theme lives in this repo: `layouts/`, `assets/css`, `assets/js` and `static/fonts`. There is no CDN, no framework and no build step beyond Hugo. Both scripts are deferred and optional, so every page reads fine without JS.

## Tokens

Defined at the top of `assets/css/site.css`. Light is the default, `[data-theme="dark"]` overrides the colors, and a short script in `<head>` picks the theme before first paint.

| Group | Tokens |
| --- | --- |
| Color | `--bg`, `--surface`, `--rule`, `--text`, `--text-2`, `--muted`, `--accent`, `--accent-soft`, `--hl`, `--on-accent`, `--ok`, `--error` |
| Code | `--syn-keyword`, `--syn-string`, `--syn-number`, `--syn-function`, `--syn-comment` (used by `assets/css/chroma.css`) |
| Type | `--font-text` (Newsreader), `--font-ui` (Inter), `--font-mono` (JetBrains Mono), `--step-body`, `--step-title`, `--step-h2`, `--step-ui`, `--lh-body` |
| Layout | `--measure` (31em, about 640px), `--s1` to `--s9` (4px to 96px) |

Fonts are self-hosted variable files with size-matched fallbacks (`Newsreader Fallback`, `Inter Fallback`). Newsreader roman has the optical size and weight axes, the italic has weight only. Only the latin Newsreader roman file is preloaded. A post loads Newsreader roman, Inter and JetBrains Mono (tags, note dates, `##` anchors and code), plus Newsreader italic when the dek or emphasis is on the page.

## Front matter the theme reads

| Field | Use |
| --- | --- |
| `title` | Page H1 and list titles. Notes may leave it empty, the page gets a hidden H1 "Note, <date>". |
| `description` | The dek under the title, meta description, list summaries. Falls back to the summary. |
| `date` | Order everywhere, shown as a date and as `datetime`. |
| `tags` | Tag links, related posts, tag pages. |
| `series` | Groups posts into the series box at the end of a post, ordered by date. |
| `url` | Overrides the permalink. Files that share one `url` appear once in every list, the first by date wins. |
| `tldr` | A short box before the body. |
| `hidden: true` | Keeps a post out of the home and archive lists. |
| `x_url` or `source` | Marks a cross-post from X. It is listed under Notes, not Essays. |
| `lastmod` | Update date. Wins over the git date. A post shows "Updated" only when the field is in the front matter and is a later day than `date`, git dates never count. |
| `img` or `images` | Social image, a file under `static/`. External, empty or missing files fall back to the generated card. |
| `params.lang` | `pt-BR` or `en`. Without it the language is guessed from the text. Hugo rejects a top level `lang`, so nest it under `[params]` (`params:` in YAML). |

Code fences accept `title="main.go"` for the label in the code bar (the language is the default) and `hl_lines=[2,4-6]` for highlighted lines:

````
```go {title="main.go" hl_lines=[2]}
```
````

A level 1 heading inside the body renders as an H2 without an anchor, the page title is the only H1.

## Sidenotes

Write footnotes the usual way (`text[^1]` and `[^1]: note`). Hugo renders the list at the end of the post. From 1100px wide, `assets/js/reading.js` copies each note beside its reference as a sidenote and visually hides the list. Below that, clicking the number toggles the note under its paragraph. Without JS, and in print, the list at the end is what you get.

## Markdown output

Every post also publishes `/<slug>/index.md` (output format `markdown`, template `layouts/_default/single.markdown.md`) with the title, description, URL, date, tags and the raw Markdown. The post footer links to it.

## Budget and checks

`npm run check:seo` reads `public/` and fails on JSON-LD that is not an object, a page without canonical, or an `og:image` / `twitter:image` that is not an absolute image URL or points to a file missing from `public/`. Run `node scripts/generate-og.mjs` before it, Netlify does the same.

- Built CSS at most 12 KB gzip, built JS at most 3 KB gzip. `npm run check:budget` reads `public/` and fails when either is over. It also fails on any woff2 outside the allowlist in the script (Newsreader opsz roman, Newsreader italic, Inter, JetBrains Mono, latin and latin-ext). It is not part of the Netlify build.
- `node scripts/shots.mjs <outdir> [publicDir]` saves full page screenshots (home, archive, a long post, a tag page, light and dark, 1280px and 390px). It needs `playwright-core` installed globally or in `NODE_PATH`, see the comment at the top of the file.
