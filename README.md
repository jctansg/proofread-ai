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

## Run locally
Any static server from the repo root or this folder:
```bash
python3 -m http.server 8000
# → http://localhost:8000/proofread-ai/index.html
```
