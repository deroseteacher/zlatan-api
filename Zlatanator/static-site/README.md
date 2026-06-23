# Zlatanator Static Site

This folder contains a standalone static HTML version of Zlatanator.

Open `index.html` directly in a browser or deploy this folder to any static host:

- GitHub Pages
- Netlify
- Vercel static project
- Cloudflare Pages
- Any traditional web host

## AI Integration

Do not put an OpenAI API key in this HTML file. Browser code is public.

The page works out of the box with a local in-browser humor engine. To use real AI output, deploy a serverless endpoint that accepts:

```json
{
  "text": "I submitted my college application.",
  "language": "en",
  "worldCupMode": true,
  "variationSeed": "optional"
}
```

and returns:

```json
{
  "output": "The university did not receive an application. It received an opportunity to witness greatness."
}
```

Then edit this line in `index.html`:

```js
translateApiEndpoint: ""
```

For example:

```js
translateApiEndpoint: "/api/translate"
```

If the endpoint is unavailable, the static page falls back to the local generator.
