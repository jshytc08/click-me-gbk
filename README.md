# A little lambing

A small Taglish apology page: ask “Galit ka ba?”, acknowledge an honest answer, and celebrate when things feel okay again. Built with HTML, CSS, and plain JavaScript. No runtime dependencies or backend.

## Run locally

Use Node.js 22 or later:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4387. You can also open `index.html` directly.

## Develop and verify

```sh
npx playwright install chromium
npm run check
npm run format
```

Checks cover formatting, JavaScript syntax, and desktop/mobile browser behavior: repeated replies, celebration, replay, focus, reduced motion, and the JavaScript-disabled fallback.

Click “Oo, medyo” to draw a random note without replacement. All 1,003 notes appear before a new shuffled cycle begins, with no immediate repeat between cycles. Replay resets the screen while preserving the current cycle; a page reload starts fresh. The 1,000 new notes pair 50 apology statements with 20 supportive follow-ups.

## Customize and deploy

Edit initial copy in `index.html`, the 1,003 notes in `js/notes.js`, and presentation in `css/styles.css`. Typography uses locally hosted Lora and Manrope variable fonts; their SIL Open Font Licenses are included under `fonts/`. The ivory stationery layout uses compact artwork, a clear type hierarchy, and an inset panel for longer notes.

Original GIFs live in `images/`; reduced motion uses `heart.svg`. Keep alt text aligned with replacement artwork.

Serve `index.html`, `css/`, `js/`, `fonts/`, and `images/` on any static host, including GitHub Pages. No build or environment variables are required. Relative asset paths support repository subpaths.

See [architecture](docs/architecture.md), [verification](docs/verification.md), [agent instructions](AGENTS.md), and [changelog](CHANGELOG.md). Existing licensing is in [LICENSE](LICENSE).
