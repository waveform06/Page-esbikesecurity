# ebikesecurity.co.uk

Static website for ebikesecurity.co.uk: independent UK advice on e-bike (and e-scooter) security, paid for by affiliate links.

Built with [Astro](https://astro.build). The output is plain static HTML in `dist/`, so it can be hosted anywhere (Cloudflare Pages, Netlify, Vercel, any web server).

## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs the site to dist/
npm run preview   # serves the built site
```

Needs Node 20 or later.

## Where things live

| What | Where |
|---|---|
| Articles (Markdown) | `src/content/articles/best/` (top picks) and `src/content/articles/how-to-choose/` (buying guides) |
| Outbound and affiliate links | `src/data/links.json` |
| Site name, nav topics, contact email | `src/data/site.ts` |
| Homepage, about, disclosure, privacy | `src/pages/*.astro` |
| Layout (header, footer, meta tags) | `src/layouts/Base.astro` |
| Styles | `src/styles/global.css` |

## Affiliate links

Articles never contain merchant URLs directly. Every buy button links to `/go/<key>/`, and the site generates a redirect page for each key in `src/data/links.json`.

When a programme approves you, paste your tracked link into that key's `url` and set `"affiliate": true`. Every page using it updates on the next build.

Links to `/go/` automatically get `rel="sponsored nofollow"`. `robots.txt` and the sitemap both exclude `/go/`.

To add a new product link, add a key to `links.json`, then use `[Check price →](/go/your-key/)` in the article.

## Adding an article

Create a Markdown file in the right folder with this front matter:

```yaml
---
title: "Page title"
description: "One-sentence summary for search results (about 150 characters)."
kind: best          # or: guide
topic: locks        # locks | second-locks | home-security | trackers | marking | insurance
navTitle: "Short title"
updated: 2026-12-18
financial: false    # true adds the "not financial advice" notice (insurance pages)
---
```

The URL comes from the file path. For example, `best/e-bike-locks.md` becomes `/best/e-bike-locks/`.

Mark unconfirmed prices or ratings as `<span class="tbc">TBC</span>`. Find any left with `grep -rn 'class="tbc"' src/content`.

## Deploying

Any static host works. Build command: `npm run build`. Output directory: `dist`. The site URL is set to `https://ebikesecurity.co.uk` in `astro.config.mjs`, which is used for canonical links and the sitemap.

See `docs/LAUNCH-CHECKLIST.md` before going live.

## Node version

The site needs Node 22.23.4 or newer (Astro's minimum). `.nvmrc` and `.node-version` pin 22.23.5, which is what it was built and tested with. Most hosts read one of these files. If yours doesn't, set Node to 22.23.5 (or the newest 22.x or 24.x) in its build settings, or set the environment variable `NODE_VERSION=22.23.5`.

## Hosting that runs `npm start`

Some hosts expect a Node server rather than static files. For those, `npm run build` then `npm start` runs `server.mjs`, a small dependency-free server that serves `dist/` on `$PORT`. It handles trailing-slash redirects (`/about` → `/about/`), the 404 page, long caching for `/_astro/` files, basic security headers and a `/healthz` check.

On a static host (Netlify, Cloudflare Pages and similar) you don't need it: set the build command to `npm run build` and the output folder to `dist`.
