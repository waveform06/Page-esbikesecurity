# Device tests

Checks every page in the sitemap (plus the 404 page) for: sideways scrolling, elements spilling off the screen, fonts and styles loading, the hero picture rendering, tap targets under 44px outside running text, text under 12px, broken images, script errors and failed requests.

- `webkit_run.py`: WebKit (WebKitGTK, the engine family Safari uses) at iPhone SE, iPhone 16, iPhone 16 Pro Max, iPad mini and 1280px desktop widths.
  Needs Ubuntu packages `gir1.2-webkit2-4.1 python3-gi python3-gi-cairo xvfb`.
  `Xvfb :97 & DISPLAY=:97 python3.12 tools/device-test/webkit_run.py http://localhost:4321 out`
- `run.py <base> <out> android`: Chrome in Android mobile mode (touch, mobile viewport, device pixel ratio) at Pixel 9, Galaxy S25, Galaxy A16 and Galaxy Tab S9 sizes, plus a real tap test. Needs `pip install playwright` and Chrome.

Run `npm run build && npx astro preview --port 4321` first.

These are engine tests, not real handsets. Before launch, open the live site once on a real iPhone in Safari and a real Android phone in Chrome.
