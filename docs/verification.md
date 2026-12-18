# Frontend verification

The local production build was checked on 18 December 2026. This repository contains 25 public routes, a custom missing-page response, robots, sitemap and a generated social preview.

## Checks

- The TypeScript check, ESLint, nine logic and contract tests, 13 Chromium browser journeys and the Next.js production build passed. The dependency install reported zero known vulnerabilities. The default Mac Node 23.11.0 runtime produced an engine warning for an ESLint dependency.
- The [route sweep](screenshots/route-review.json) covered all 25 public routes and an unknown URL. The browser returned the expected status codes without horizontal page overflow, missing assets or console errors. Every route was captured at 390 and 1440 CSS pixels. The homepage, enquiry, radio service, website design and NaraBox detail also ran at 360, 430, 768, 1024, 1920 and landscape 844 × 390. The sweep produced 82 full-page captures. The selected screenshots below are saved with the project.
- Follow-up checks after moving the loading boundary included a JavaScript-disabled first render, the 320 × 568 opening, a filtered work URL, a phone enquiry and the full browser suite. With normal motion enabled, the on-air transition, signal view, service selection, founder artwork and pointer drag were exercised. The browser suite runs with reduced motion.
- Audio checks covered the shared sample start time, changes to instrument layers, the raw and processed switches, muted radio startup and disposal on navigation. Playback quality through physical speakers and headphones was not assessed.
- One local device can play both StudioPass roles. No real money, personal details, external messages or backend writes are part of the test flow. Clip playback uses original animated vector scenes. All portfolio data remains illustrative.

## Simulated phone performance

Three cold production homepage observations in headless Chromium 149 at 390 × 844 with 2× device scale, a 4× CPU slowdown, 100 ms added latency and 4 Mbps download. Browser cache was disabled. Largest contentful paint measured 2,552 ms, 1,048 ms and 1,632 ms, with a median of 1,632 ms. All three runs reported zero layout shift. The slowest exceeded the 2.5 second goal. These observations depend on local host load. They are not field data, physical device results or a Lighthouse audit.

## Screenshots

[Desktop](screenshots/home.jpg) · [Phone](screenshots/phone.jpg) · [Compact](screenshots/compact.jpg) · [Small phone](screenshots/small-phone.jpg) · [Mobile menu](screenshots/menu.jpg) · [Listener](screenshots/listening.jpg) · [Signal path](screenshots/signal.jpg) · [Identity](screenshots/identity.jpg) · [Broadcast](screenshots/broadcast.jpg) · [NaraBox TV](screenshots/pass.jpg) · [StudioPass](screenshots/queue.jpg) · [Zuri Ride](screenshots/fleet.jpg) · [Prints](screenshots/prints.jpg) · [Enquiry](screenshots/enquiry.jpg)

See the [README](../README.md) for repeatable commands. Physical Android, iOS, Safari, Firefox, assistive technology testing, production traffic and live backend integration remain unverified.
