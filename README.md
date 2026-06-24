# shortlinks

URL shortener built on Cloudflare.

**Live:** https://shortlinks.charliesavard.workers.dev

## What it does

- Create short links from `/` (random slug or custom)
- `GET /:slug` redirects and logs a click
- `/stats/:slug` shows click count per link
- `/dashboard` lists all links with totals

## Stack

- **Hono** on Cloudflare Workers (JSX for HTML pages)
- **KV (`URLS`)** slug for URL on redirect
- **D1 (`DB`)** `links` table for the dashboard, `clicks` table for analytics
- **Static assets** `public/js/` for form submit, copy, delete, live stats polling

I used KV for redirects and D1 for click analytics because KV can't do COUNT/JOIN.
On create/delete I update both KV and D1 so redirects and the dashboard stay aligned.

## Local setup

```bash
npm install
npx wrangler d1 migrations apply shortlinks-db --local
npx wrangler d1 execute shortlinks-db --local --file ./db/schema.sql
npm run dev
```

Open http://localhost:8787

## Deploy

```bash
npx wrangler d1 migrations apply shortlinks-db --remote
npx wrangler d1 execute shortlinks-db --remote --file ./db/schema.sql
npm run deploy
```

## Project layout

```
src/index.tsx      API routes + DB/KV logic
src/views/         page components (Home, Dashboard, Stats)
src/components/    shared Layout
src/styles/        Tailwind
public/js/         client-side scripts
migrations/        D1 migrations
```

## Styling
```bash
npm run build:css
```