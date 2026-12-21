# Taifa Sacco concept site

[![CI quality gate](https://github.com/generational-cut/taifa-sacco-concept/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/generational-cut/taifa-sacco-concept/actions/workflows/ci.yml)

**Live:** https://taifa-sacco-concept.kelvinkariukikk47.workers.dev

A concept website for Taifa DT Sacco, Nyeri, prepared for a pitch to Taifa's management. It is not the official
Taifa Sacco site and is kept out of search engines (`robots.txt` and `noindex`). Content comes only from `src/data`;
anything not published reads "Confirmed at your branch". Rules for anyone editing: [CLAUDE.md](CLAUDE.md).

## Run it

```sh
npm ci
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve dist/ on http://localhost:4173
```

## Checks (CI runs the same on every push to main and every pull request)

```sh
npm run lint
npx tsc --noEmit -p tsconfig.app.json
npm test                  # unit tests (Vitest)
npx playwright test       # browser tests at 375 px and 1440 px
```

## Hosting

Cloudflare Workers static assets, built from `main` by Workers Builds:

- `wrangler.jsonc`: serves `dist/`, single-page-app routing, no preview URLs.
- `public/_headers`: security headers (HSTS, CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy,
  X-Content-Type-Options). A new outside service (tiles, images, APIs) must be added to the CSP there.

## Branch pins

Every branch pin marks its town centre until an exact one is known. Fill `lat,lng` (and building, street, landmark)
in `branch-pins.csv`, then run `npm run pins`.
