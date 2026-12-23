# GoBus frontend (public website)

Next.js 16 (App Router, TypeScript, Turbopack) port of the static GoBus site. Same markup, same CSS,
same behaviour; content now comes from the backend API (`/api/v1`, see `../ARCHITECTURE.md`).

## Setup

```bash
cd frontend
npm install
cp .env.example .env      # already present with local defaults; fill REVALIDATE_SECRET
npm run dev               # http://localhost:3000
npm run build && npm start
```

| Variable | Used by | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | server | canonical URLs, Open Graph, sitemap, robots |
| `API_URL` | server | where pages read content from (can be a private address) |
| `NEXT_PUBLIC_API_URL` | browser | where the forms POST (`/quotes`, `/contact`) |
| `REVALIDATE_SECRET` | server | must equal the backend's `REVALIDATE_SECRET` |

The backend does not need to be running to build: if the API is unreachable, `lib/api.ts` logs a
warning and uses the bundled copy of `tools/seed` in `data/fallback/`.

## Routes

| Route | File | Data |
|---|---|---|
| `/` | `app/page.tsx` | settings, featured services (`?featured=true`), all services (quote form list), trip options, areas + counties, reviews, FAQs |
| `/services` | `app/services/page.tsx` | settings, all services |
| `/services/[slug]` | `app/services/[slug]/page.tsx` | one service (static params from `/services`), settings, services |
| `/about` | `app/about/page.tsx` | settings, areas, reviews |
| `/contact` | `app/contact/page.tsx` | settings, FAQs |
| `/blog` | `app/blog/page.tsx` | posts |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | one post (static params from `/posts`) |
| `/sitemap.xml`, `/robots.txt` | `app/sitemap.ts`, `app/robots.ts` | services, posts |
| 404 | `app/not-found.tsx` | settings |
| `POST /api/revalidate` | `app/api/revalidate/route.ts` | — |

Old static URLs (`/services.html`, `/blog/x.html`, …) redirect permanently (`next.config.ts`).

## Folder map

```
app/            routes, layout (fonts, <head>), globals.css (the static site's <style>, unchanged
                except /assets URLs; small additions at the end are marked)
components/     Shell (loader + header + main + footer), Loader, Header, Footer, Hero, HeroQuoteCard,
                PageHero, ServiceStrip, TripOptions, Areas, ServicesGrid, Ride, Tour, About,
                QuoteSection, Reviews, Faq, ContactCard, BlogList, PostBody, JsonLd, SiteScripts, icons
lib/api.ts      the only place that talks to the backend (typed, cached, tagged, with fallback)
lib/types.ts    API types;  lib/site.ts helpers (URLs, anchors);  lib/seo.ts metadata + JSON-LD
data/fallback/  copy of tools/seed used when the API is down
public/assets/  images, logo, lenis, tour map, loader.js (inlined), site.js (interactions)
```

## Data flow and caching

1. Pages are server components. Each content read in `lib/api.ts` is a `fetch(API_URL + path,
   { next: { revalidate: 3600, tags: [tag] } })`. Tags: `settings`, `services`, `trip-options`,
   `faqs`, `areas`, `reviews`, `posts`.
2. Pages are prerendered at build (ISR, `revalidate = 3600`): visitors get static HTML; at most once an
   hour a page is re-rendered in the background with fresh API data.
3. When an admin saves, the backend calls `POST /api/revalidate` with header
   `x-revalidate-secret: <REVALIDATE_SECRET>` and body `{"tags":["services"]}`. The route checks the
   secret (401 otherwise), keeps only known tags (400 if none) and calls
   `revalidateTag(tag, { expire: 0 })`, so the next request to any page using that data renders fresh.
   New service or post slugs render on first visit (`dynamicParams = true`) and are then cached.
4. If the API errors, the bundled seed copy is used (warning in the server log). Note that this
   fallback result is cached for the normal hour, so keep the backend up in production.
5. No client-side content fetching. The browser only calls the API for the forms.

## Interactivity (design parity)

- The static site's inline scripts are ported almost verbatim into `public/assets/js/site.js`
  (nav, dropdowns, reveal on scroll, custom scrollbar, marquee, reviews carousel, booking
  calendar, date/time/list dropdowns, location search, FAQ accordion, Lenis, parallax).
  `components/SiteScripts.tsx` loads it once **after React hydration** (useEffect), so the DOM
  changes it makes never collide with hydration. The URL carries a content hash for cache busting.
- The loader script (`public/assets/js/loader.js`) is inlined right after the loader markup, so it
  runs before first paint exactly as before. Each page passes its own hero photo to the loader.
- Navigation uses plain `<a>` links (full page loads). That is deliberate: every page plays its own
  loader animation into its hero, the script initialises once per load, and pages are static and
  cached, so there is no benefit from client-side routing worth re-implementing all of that.
- Forms (`data-source="hero" | "calendar" | "contact"`) POST JSON to `NEXT_PUBLIC_API_URL`:
  `/quotes` with `tripType` (`one-way|round-trip|hourly`), `time`/`returnTime` as 24h `HH:mm`,
  `passengers`, `source`, `page` (pathname) and the empty honeypot `website`; `/contact` with
  name/email/phone/subject/message/website. The submit button is disabled while sending; success
  shows the existing `.form__ok` state; errors show `.form__err` (field list for 400
  `validation_error`, retry message for 429, phone/WhatsApp fallback for 503 / network errors).

## Content notes

- `settings.heroTitle` may contain `<em>` for the italic accent (only em/b/strong/i/mark/br are kept).
- Posts may carry an optional `tagline {highlight, rest, em}` for the card notch; without it the
  card shows the category. The fallback copy includes the taglines from the static site.
