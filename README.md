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

## Customize and deploy

Edit initial copy in `index.html`, replies in `js/script.js`, and presentation in `css/styles.css`. Original GIFs live in `images/`; reduced motion uses `heart.svg`. Keep alt text aligned with replacement artwork.

Serve `index.html`, `css/`, `js/`, and `images/` on any static host, including GitHub Pages. No build or environment variables are required. Relative asset paths support repository subpaths.

See [architecture](docs/architecture.md), [verification](docs/verification.md), [agent instructions](AGENTS.md), and [changelog](CHANGELOG.md). Existing licensing is in [LICENSE](LICENSE).
