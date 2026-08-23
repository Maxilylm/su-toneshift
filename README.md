# ToneShift

> Paste any text and see it rewritten in six different tones side by side.

**[Live demo](https://toneshift-mlx.vercel.app)**

The same message needs a different voice depending on who reads it — a Slack note, a client email, and a LinkedIn post are not interchangeable. ToneShift sends your text through a single Groq completion that returns all six rewrites at once as structured JSON: Professional & Corporate, Casual & Friendly, Academic & Scholarly, Persuasive & Sales, Empathetic & Supportive, and Gen-Z & Internet. Each rewrite is instructed to preserve the original meaning and stay roughly the same length as the input.

## Features

- Six tone variants generated in one request rather than one call per tone
- Color-coded result cards, one per tone, with copy-to-clipboard on each
- 5,000-character input limit enforced on the server
- JSON mode (`response_format: json_object`) keeps the six rewrites reliably parseable
- Explicit error states for empty input, oversized input, and upstream API failures

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS v4
- Groq API — `llama-3.3-70b-versatile`

## Running locally

```bash
npm install
npm run dev
```

Requires `GROQ_API_KEY` in `.env.local` (see `.env.example`).

---

Part of a series of 91 small web apps. [Browse them all](https://lorenzoylosada.vercel.app).
