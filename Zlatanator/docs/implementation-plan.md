# Zlatanator Version 1.0 Implementation Plan

## Build Complete

- Mobile-first translator screen.
- Template cards for high-intent use cases.
- Random challenge generator for repeat usage.
- 25-language selector.
- World Cup Mode.
- Dedicated prompt system.
- API route with rate limiting, caching, character limits, safety softening, and OpenAI generation.
- Copy, share, image download, and another-version actions.
- PostHog event hooks.

## Version 1.0 Launch Plan

1. Connect production services.

- Add OpenAI key.
- Add PostHog key.
- Add Vercel KV or Redis for shared cache and rate limiting.
- Add Postgres only if user accounts, history, or cost dashboards are needed in v1.

2. Validate quality.

- Test all 25 languages with native speakers or short review samples.
- Create a 40-case prompt eval set across resignation, dating, customer complaint, school, work, and social posts.
- Score each output against the KPI: screenshot-worthy or not.

3. Harden safety.

- Add OpenAI moderation or equivalent before generation.
- Log safety actions by category.
- Add automated tests for violent, hateful, illegal, and targeted insult inputs.

4. Prepare growth loops.

- Seed share cards for the top templates.
- Create World Cup match-day challenges.
- Add UTM tracking to shared URLs.
- Add a landing snippet below the app only after the translator remains the first screen.

5. Optimize cost.

- Keep initial max input at 6,000 characters.
- Cache exact prompt-language-mode requests for 24 hours.
- Start with 20 requests per IP per hour.
- Monitor model spend daily in the first week.
- Reduce max output tokens if average share quality remains high.

## Future Enhancements

- History gallery for recent translations.
- Community leaderboard for funniest share cards.
- Match-day prompt packs.
- Server-side rendered share pages with Open Graph images.
- Premium batch mode for resumes, speeches, and essays.
