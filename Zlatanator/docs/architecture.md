# Zlatanator Architecture

## Product Flow

1. User enters or selects ordinary text.
2. User selects one of 25 languages and optionally enables World Cup Mode.
3. Client sends text, language, World Cup setting, and optional variation seed to `/api/translate`.
4. API applies character limits, rate limits, safety checks, and cache lookup.
5. API calls OpenAI with the dedicated Zlatanator system prompt.
6. Client displays output and enables copy, native share, image download, and another variation.

## Frontend

- `src/app/page.tsx`: app entry.
- `src/components/translator-shell.tsx`: primary mobile-first product UI.
- `src/components/template-carousel.tsx`: horizontal preset cards.
- `src/components/share-card.tsx`: canvas-based image generation for social formats.
- `src/components/ui/*`: shadcn-style primitives.
- `src/store/use-translator-store.ts`: Zustand state for editor, output, language, and loading state.

## Backend

- `src/app/api/translate/route.ts`: all v1 translation orchestration.
- `src/lib/prompt.ts`: dedicated system and user prompts.
- `src/lib/safety.ts`: first-pass input moderation/softening.
- `src/lib/cache.ts`: cache abstraction for duplicate requests.
- `src/lib/rate-limit.ts`: request bucket limiter.

## AI Behavior

The prompt is optimized for:

- 80% humorous confidence.
- 20% absurdity.
- Third-person self-reference when appropriate.
- Football, lion, king, legend, destiny, greatness themes.
- World Cup/tournament language only when enabled.
- Language preservation, not automatic translation.
- Harmless transformation for offensive inputs.

## Production Hardening

Before scale, move these in-memory primitives to shared services:

- Cache: Vercel KV, Upstash Redis, or Cloudflare KV.
- Rate limiting: Vercel KV or Upstash rate limiter.
- Usage events: PostHog plus server-side event capture for API completions.
- Abuse protection: OpenAI moderation or a dedicated classifier route before generation.

## Deployment

Vercel is the intended deployment target.

Required environment variables:

- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `TRANSLATION_MAX_CHARS`
- `NEXT_PUBLIC_TRANSLATION_MAX_CHARS`
- `RATE_LIMIT_MAX`
- `RATE_LIMIT_WINDOW_SECONDS`
- `NEXT_PUBLIC_POSTHOG_KEY`
- `NEXT_PUBLIC_POSTHOG_HOST`
