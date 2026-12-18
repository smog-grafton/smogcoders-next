# Smog Coders

Local Next.js App Router frontend in TypeScript. All content, audio and interactions work without API keys. The portfolio and project brief are simulations. No messages or payments leave the browser.

## Run on this Mac

```sh
cd /Applications/XAMPP/xamppfiles/htdocs/smogcoders-next
npm ci
npm run dev
```

Open http://localhost:3000. Dependencies are already installed in the working directory, so skip `npm ci` for a normal restart. For a production preview run `npm run build` then `npm start`. Use an active Node LTS version compatible with Next.js and the lint tools. The system Node 23 installation can produce a dependency engine warning.

## Verify

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

Playwright uses Chromium. On a fresh machine install its matching browser with `npx playwright install chromium`. The browser suite starts the production server at 127.0.0.1 on port 3211 unless BASE_URL is supplied.

For interactive QA, run `npm start -- --hostname 127.0.0.1 --port 3211`, then use a second terminal in the project directory.

```sh
export BASE_URL=http://127.0.0.1:3211
node scripts/review.mjs
node scripts/highlights.mjs
node scripts/measure.mjs
```

The route sweep reads the sitemap, checks status, overflow, assets and browser errors, and captures screenshots under /tmp/studio-review. Override REVIEW_DIR to save elsewhere. Highlights refreshes the curated screenshots in docs/screenshots. Measure reports a cold Chromium observation on a simulated 390 × 844 phone at 4× CPU slowdown, 100 ms added latency and 4 Mbps down. These are local observations, not production field data.

## Project map

- App routes live in `app`. The six disciplines, 13 services and seven projects are defined in `lib/mock/catalogue.ts`.
- The provider, contracts and simulation logic are in `lib/provider.ts`, `lib/models.ts` and `lib/state.ts`. The demo registry is in `components/demos/index.tsx`.
- `node scripts/press.mjs` regenerates the Side B sleeve SVG. Original sound synthesis lives in `lib/sound.ts`.
- Service and vehicle selections travel as approved query values. The view preference is held in session storage. Form details stay in React memory until copied. Open the development test disclosure on the review screen to simulate an unavailable preview and retry it.
- See the [backend handoff](docs/backend-handoff.md) for the proposed Laravel and Filament contract. The studio keeps its pre-publication approval checklist private.
