# Proofread AI

Paste a draft, get inline fixes — a browser-based AI proofreader that marks spelling, grammar, clarity, tone and word-choice issues directly in your text, each with an explanation you can accept or dismiss.

**Live:** https://jctansg.github.io/proofread-ai/

## Features
- Inline issue marking: every suggestion is wrapped in the draft so you see exactly what changes
- Four issue categories — grammar & spelling, clarity, tone, word choice — each filterable in the report
- Per-issue explanations, accept/dismiss actions, and a summary plus detected-tone report with a spectrum meter
- Readability stats: word count, sentence count, estimated reading time, Flesch-style score
- Export the cleaned draft to TXT, Markdown or a Word document
- BYOK settings panel: any OpenAI-compatible `/chat/completions` endpoint
- Dark/light theme, installable PWA; twelve UI languages

## Languages
English, 中文, हिन्दी, Español, Français, Bahasa Indonesia, Português, Русский, العربية, 日本語, 한국어, Tiếng Việt — pick a language in the topbar.

## How it works
- Runs entirely in the browser; no backend of its own
- Bring your own key: point it at any OpenAI-compatible `/chat/completions` endpoint — the API key stays in localStorage (`proofread-ai`) and requests go straight from your browser to your endpoint
- Your draft is sent to your configured endpoint only when you press Proofread; nothing is stored on any server
- Issues are located in the text by exact phrase match, so suggestions stay anchored to your words

## Requirements
- Node.js `>=22.23.4`
- npm

## Commands
Run these from the project root:

```sh
npm install
npm run dev       # local dev server at localhost:4321/proofread-ai/
npm run build     # production build into dist/
npm run preview   # preview dist/ locally
npm run astro ... # run Astro CLI commands
```

The deployable site is the `dist/` directory. It is deployed at `https://jctansg.github.io/proofread-ai/`, so `astro.config.mjs` sets `site` and `base`.

## Languages
English lives at `/`; the other languages get their own routes (`/zh/`, `/hi/`, `/es/`, `/fr/`, `/id/`, `/pt/`, `/ru/`, `/ar/`, `/ja/`, `/ko/`, `/vi/`). Pick a language in the topbar to switch.

## Project structure
```text
src/
├── pageComponents/   Page body (Proofread.astro)
├── layouts/          Base HTML document and head metadata
├── lib/              i18n dictionaries, locale helpers, SEO, sitemap
├── pages/            Routes (/ and /[locale]/), 404 and sitemap.xml endpoint
├── scripts/          Vanilla client entrypoint (app.js)
└── styles/           Global CSS
public/
├── icon.svg
├── og-image.png
├── manifest.webmanifest
└── sw.js             Service worker (PWA offline cache)
```

## Updating content
- Site identity and canonical URL: `SITE` in `src/content.js`
- Languages and URL prefixes: `src/lib/locales.js`
- Translations: `STR` in `src/lib/i18n.js`
- Page copy and markup: `src/pageComponents/Proofread.astro`
- AI prompt and app logic: `src/scripts/app.js`

## Deployment
1. Run `npm run build`.
2. Upload the contents of `dist/` to the static host.
3. Confirm `SITE.url` in `src/content.js` and `base` in `astro.config.mjs` match the final public URL.

## License
MIT
