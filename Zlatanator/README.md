# Zlatanator

Zlatanator is a mobile-first AI web app that transforms ordinary text into exaggerated, humorous, football-legend speech designed for screenshots and social sharing.

## Version 1.0 Scope

- Next.js App Router, TypeScript, Tailwind, shadcn-style UI primitives, Zustand state.
- OpenAI-backed `/api/translate` route with prompt controls, safety softening, request caching, character limits, and rate limiting.
- 25 language options that preserve the selected language.
- World Cup Mode for tournament references and victory language.
- Template carousel, random challenge generator, native share, copy, repeat generation, and downloadable share cards.
- PostHog client events for the core funnel.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env.local` from `.env.example` and add:

```bash
OPENAI_API_KEY=your_key
OPENAI_MODEL=gpt-4o-mini
NEXT_PUBLIC_POSTHOG_KEY=your_posthog_key
```

3. Run the app:

```bash
npm run dev
```

The API has a deterministic local fallback when `OPENAI_API_KEY` is missing, so the UI can still be reviewed before credentials are added.

## Static HTML Version

A standalone static website is available in `static-site/index.html`.

This version can be deployed to any static host and works without a backend using a local in-browser humor engine. To connect it to real AI output, deploy a serverless translation endpoint and set `translateApiEndpoint` in the static file. Never put an OpenAI API key directly in browser JavaScript.

## Cost Controls

- `TRANSLATION_MAX_CHARS` limits prompt size.
- `RATE_LIMIT_MAX` and `RATE_LIMIT_WINDOW_SECONDS` reduce abuse.
- Memory caching avoids duplicate paid generations during early MVP traffic.
- Use Vercel KV or Upstash Redis before launch for distributed rate limiting and cache persistence.
- Default model is configurable with `OPENAI_MODEL`; use a low-cost model for v1 traffic.

## Primary KPI

Would a user screenshot this and send it to a friend?

Track with:

- `translate_clicked`
- `translation_completed`
- `output_copied`
- `native_share_clicked`
- `share_card_downloaded`
- `challenge_generated`
- `template_selected`

## Launch Checklist

- Add OpenAI and PostHog environment variables in Vercel.
- Replace in-memory cache/rate limiting with Vercel KV for production scale.
- Run `npm run lint`, `npm run typecheck`, and `npm run build`.
- Add a public privacy policy and lightweight terms page before paid acquisition.
- Create seed posts for World Cup moments and template-led share examples.
