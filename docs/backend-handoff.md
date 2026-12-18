# Smog Coders backend handoff

The Next.js frontend runs entirely from local fixtures. No Laravel service, database, store account or production enquiry route is connected. All HTTP routes in this document are proposals for contract review.

## Replacement point

Pages use `provider.content` in `lib/provider.ts`. Its asynchronous `Repository` contract and `EnquiryGateway` live in `lib/models.ts`. The mock implementation and ordered records live under `lib/mock`. Catalogues are read directly on the server. Client-side controls receive serialisable values. The only enquiry gateway call is the development-only preview test in `app/contact/Enquiry.tsx`. Copying uses the local clipboard.

For Laravel, select a validated provider explicitly in server configuration, for example `CONTENT_PROVIDER=laravel`. Split server-only credentials and the browser-safe enquiry entry point at the provider boundary before adding secrets. Reject unrecognised configuration. Fetch directly from the configured Laravel origin in server components, validate resource shapes, map snake case to the existing models and throw on transport or validation failure. Return undefined only for a confirmed missing detail. Never substitute mock data on an API error. Use the same contract tests and screenshots for both providers.

## Proposed API

| Resource | Proposed endpoint | Mapping |
| --- | --- | --- |
| Settings | GET /api/v1/studio | name, location, ordered navigation with label and href, optional verified email and phone, default SEO |
| Disciplines | GET /api/v1/disciplines | key to id, name, summary, sort_order |
| Services | GET /api/v1/services and GET /api/v1/services/{slug} | slug, discipline_key to discipline, name, headline, offer, provide, guide, action, demo_key to demo, SEO |
| Work | GET /api/v1/projects and GET /api/v1/projects/{slug} | slug, name, problem, response, contribution, ordered service_slugs to services, demo_key to demo, SEO |
| Media | GET /api/v1/media/{id} | src, width, height, alt, focal point, licence and variant URLs |
| Enquiries | POST /api/v1/enquiries | structured, validated brief, intake status and opaque reference |

Use a data envelope on success. Resolve stable slugs rather than database IDs in links. Disciplines own many services. Projects and services share an ordered many-to-many pivot. The first related service is the project enquiry default. The first three ordered projects feature on the homepage. Preserve unique keys and slugs and sort by sort_order then slug. Details can embed related service slugs and SEO images to avoid extra requests. Send only published records with published_at at or before the current time, including on nested relationships, sitemap, metadata and social cards.

Example service response

```json
{
  "data": {
    "slug": "online-radio",
    "discipline_key": "broadcast",
    "sort_order": 10,
    "name": "Radio station setup & online hosting",
    "headline": "Already on FM? Let people listen on their phones.",
    "offer": "Connect a studio mixer to a player on the web and on mobile.",
    "provide": "Tell us about your mixer and internet connection.",
    "guide": "Take the channel on air and disconnect the encoder.",
    "action": "Discuss my station",
    "demo_key": "radio",
    "seo": {
      "title": "Online radio hosting in Kampala",
      "description": "Try the station desk and plan your online stream.",
      "image": {
        "src": "/media/radio/share.webp",
        "width": 1200,
        "height": 630,
        "alt": "Side B record sleeve and station fader"
      }
    }
  }
}
```

## Filament ownership

Editors manage the settings, verified contact links, navigation, disciplines, written offers, portfolio descriptions, service associations, publication status, ordering, redirects, SEO titles and descriptions, approved media and rights. Require useful alt text for meaningful images. Keep approval notes, unpublished data and originals private. Generate responsive AVIF and WebP variants at 480, 960 and 1600 pixels where the original permits, plus a 1200 × 630 share image. Preserve intrinsic dimensions and crop anchors. Allow only known internal paths and approved media hosts. Limit demo_key to the typed registry in `components/demos/index.tsx`. Do not accept scripts, raw HTML, component source or arbitrary animation settings.

Keep the mixer, generated audio, fictional payments, request queue, checklist, job runner, vehicle arithmetic, screen states and artwork logic in the frontend. The portfolio checkout never calls a payment API. Sample CMS actions must not write to Filament. The current StudioPass demo uses two views of one in-memory queue on a single device.

Public catalogue responses can use ETags and a short shared cache, for example five minutes. Use signed publish webhooks to revalidate details, related indexes, homepage, sitemap and social images. Exclude preview, restricted media and enquiries from shared caching. The current mock robots policy disallows crawling. Confirm the production domain, enable indexing only after copy and asset approval, and set canonical URLs without filter or enquiry parameters.

## Enquiry proposal

```json
{
  "name": "Example Visitor",
  "method": "Email",
  "contact": "visitor@example.org",
  "service": "online-radio",
  "option": "Studio mixer",
  "description": "We want to bring an FM show online.",
  "timing": "",
  "budget": ""
}
```

Trim all fields. Require a name up to 100 characters, an allowed method (Email, Phone or WhatsApp), matching email up to 254 characters or 7–15 phone digits, a published service slug or undecided, and 10–2,000 characters of project description. Timing and budget are optional, up to 100 characters each. Validate any option against the selected service using the allowlist in `lib/enquiry.ts`. Reject unknown fields and private credentials. Apply rate limiting, spam checks, request size limits, CSRF protection when using cookies, and an idempotency key for retries. Restrict staff access and agree a retention policy. Never put submitted details in URLs, telemetry, logs, persistent browser storage or cache keys.

Proposed 422 example

```json
{"message":"Check the highlighted fields.","errors":{"contact":["Enter a valid email address."]}}
```

Map errors to the matching inputs and focus the first. Handle 429 with Retry-After and 503 with a retry that keeps the current form in memory. Only a 201 or 202 response with a confirmed intake reference can trigger a receipt message. Acceptance does not guarantee a subsequent email was delivered. Keep the local preview and copy flow available until live intake is explicitly enabled.

## Later implementation order

1. Agree the API contract against the completed frontend. Map settings, services, projects, media and SEO to Laravel resources and Filament fields. Include status, alt text and ordering.
2. Implement the validated adapter behind the repository. Compare screenshots and fixtures, select the provider by environment and expose API failures.
3. Connect the enquiry gateway with server validation, spam controls and field errors. Only acknowledge accepted requests. Keep payments, vehicle statements and radio simulated.
4. Add temporary expiring session codes and QR pairing for two devices. A proposed POST /api/v1/demo-sessions creates a presenter token and single-use join code. Redeem it for a scoped listener token over HTTPS. Broadcast authorised requests and acknowledgements over private channels, sequence events and deduplicate by request ID. Reconnect using the last acknowledged sequence, fetch the session snapshot when needed, expire tokens and erase idle queues. Test cross-visitor isolation, replay, disconnection, expiration and the single-device fallback.
