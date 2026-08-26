# SPEC.md — Project Specification

<!-- Single source of truth. Top = product. Bottom = technical. -->

---

## Brand

- **Site name:** cinnamonrolls.nyc
- **Tagline:** the ultimate map of the city's best swirls
- **Page title:** cinnamonrolls.nyc - the ultimate map of the city's best swirls
- **Domain:** https://cinnamonrolls.nyc (live, Vercel + Squarespace DNS)
- **Instagram:** @cinnamonrolls.nyc

---

## Problem

There's no single, visual resource for finding cinnamon rolls across a city. Lists exist (The Infatuation, The Carboholic, etc.) but they're text-based articles — you can't see where spots are relative to you or to each other. If you're in a neighborhood and craving a cinnamon roll, you're Googling, scrolling articles, and cross-referencing addresses. It should be one glance at a map.

## Solution

An interactive map showing every great cinnamon roll spot in a city. You open the site, see all the pins, click one, and get a branded popup card with the bakery details. The map auto-fits to show all locations. It's fast, beautiful, mobile-first, and dead simple.

The companion guide system turns the map into an SEO-driven content destination — borough guides, neighborhood guides, style guides, dietary guides, all pulling live from the same database.

---

## What's Built

### Core map
- Full-screen Mapbox map (`light-v11` style)
- Custom SVG cinnamon roll pins (44×44px tap targets)
- Auto-fit bounds on load
- Click pin → popup card: neighborhood/borough header, name, type + rating + address, notes, "Featured by" tags, website + Instagram + "View details →" links
- Desktop: 400px sidebar with location list, search, save, nearby, Surprise Me
- Mobile: bottom sheet (peek/collapse/expand) + action bar
- Search & filter: name, borough, neighborhood, type, open-on-day, min rating
- Save / heart locations (localStorage)
- Nearby mode: geolocation → closest spots with distances, expanding radii
- Surprise Me: random location fly-to
- Share button on popup cards and guide pages

### Guide system
- `/guides` — index page with borough, neighborhood, style, dietary, and price sections
- `/guides/best-cinnamon-rolls-nyc` — flagship NYC guide (standalone, custom page)
- `/guides/[slug]` — template handles borough, neighborhood, and dietary guides via `GuideConfig`
- `/guides/types-of-cinnamon-rolls` — roll style education (standalone)
- `/guides/best-value-cinnamon-rolls-nyc` — price guide, groups spots by tier (standalone)
- All guides: Article + BreadcrumbList + optional FAQPage JSON-LD; "Updated April 2026" text; ShareButton
- `faqs?: Array<{q, a}>` field on `GuideConfig` → auto-renders FAQPage schema + visible `<details>` accordions
- Related guide cross-links on every guide page
- NYC guides live: Manhattan, Brooklyn, Queens (borough); West Village, East Village, Greenpoint, Williamsburg, Prospect Heights, Brooklyn Heights, Bed-Stuy, Park Slope, South Slope, Carroll Gardens (neighborhood); GF, vegan (dietary)

### Location pages
- `/locations/[slug]` — individual bakery pages: photo, hours, rating, notes, roll style + frosting chips, dietary badges, price, press mentions, visitor reviews, Google Maps link
- Multi-location brands render all branches on one slug (e.g., `/locations/winner` shows all Winner locations)
- FoodEstablishment JSON-LD with dateModified on every page

### Other pages
- `/today` — all spots open today, sorted by rating
- `/pop-ups` — all pop-up spots (ignores `visible`, queries by `location_type = 'Pop-up'`)
- `/submit` — add a spot / suggest an edit → `submissions` table
- `/about` — brand story + contact form → `contact_submissions` table
- `/boroughs/*` and `/neighborhoods/*` — 301 redirect to relevant `/guides/` URL

### Visitor reviews
- `ReviewsSection` component on every `/locations/[slug]` page
- Star picker, name, body (min 15 chars), optional visit date / roll style / email
- `POST /api/reviews` — validates, inserts as `pending`, sends Resend notification
- Admin approval/rejection via `PATCH /api/admin-opdl-stfrancis/reviews/[id]`
- RLS: public reads approved reviews only

### Admin dashboard (`/admin-opdl-stfrancis`)
- Cookie auth via `ADMIN_TOKEN` env var
- Tabs: Submissions, Contacts, Locations, Analytics, Reviews
- Submissions: approve/reject user-submitted spots
- Locations: activate/deactivate, toggle visibility
- Reviews: pending count badge, approve/reject
- `/admin-opdl-stfrancis/categorize` — set roll_style, frosting_types, dietary flags per spot
- Analytics tab: sessions (7d/30d), top pins, top location pages, device split, outbound clicks

### Analytics
- GA4 via direct `gtag()` (no GTM dependency)
- Supabase `analytics_events` table — fire-and-forget parallel event log
- Session ID (sessionStorage UUID), UTM capture, web vitals (CLS/INP/LCP/FCP/TTFB)
- ErrorBoundary → `error_logs` table

### Infrastructure
- ISR: all public pages revalidate every hour (`revalidate = 3600`)
- Admin: `revalidate = 0` (always fresh)
- Security headers: CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy (`next.config.ts`)
- Dynamic OG image: `opengraph-image.tsx`, 1200×630
- Sitemap: dynamic, all location/guide/utility pages

---

## Technical Architecture

### Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js (App Router, TypeScript strict) | Vercel-native, ISR for SEO, API routes for backend |
| Map | Mapbox GL JS | Custom SVG pins, smooth vector tiles, popup API |
| Database | Supabase (Postgres) | Dashboard for data management, REST API, RLS |
| Hosting | Vercel | Edge CDN, automatic ISR, one-command deploys |
| Email | Resend | Zero-config transactional email |
| Analytics | GA4 + Supabase event log | Event-level detail in Supabase, GA4 for standard reporting |

### Architecture overview

```
[Vercel / Next.js App Router]
  ├── Server components → fetch from Supabase at build/revalidate time
  ├── Client components → Mapbox GL JS, interactive UI, ReviewsSection
  └── API routes → admin actions, form submissions, reviews, email notifications

[Supabase Postgres]
  ├── locations          — NYC bakery data
  ├── city_locations     — global city bakery data (16 cities seeded)
  ├── reviews            — visitor reviews (pending/approved/rejected)
  ├── submissions        — user-submitted additions + edits
  ├── contact_submissions — contact form messages
  ├── analytics_events   — event log
  └── error_logs         — client-side error log

[Mapbox GL JS]  — map rendering, custom pins, popups (client-side only, ssr:false)
[GA4]           — standard analytics reporting
[Resend]        — email notifications
```

---

## Data Model

### `locations` table (NYC)

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| name | text | Bakery name — e.g. "Bakeri". Multi-location brands share one name. |
| display_name | text | Location-specific label — e.g. "Bakeri — Greenpoint". Falls back to `name`. **Use hyphen `-` separator, never em dash.** |
| latitude | float | GPS latitude. Verify on Google Maps before inserting. |
| longitude | float | GPS longitude. |
| neighborhood | text | e.g. "Park Slope" |
| borough | text | Manhattan, Brooklyn, Queens, Bronx, Staten Island |
| location_type | text | Sentence case: Bakery, Café, Kiosk, Market, Pop-up, Restaurant |
| notes | text | Shown on popup and location page — availability notes, what makes it notable |
| website | text | Full URL |
| instagram | text | Handle without @ |
| days_open | text | Free-text hours note, e.g. "Tue–Sun" |
| formatted_address | text | Full address string from Google Places, e.g. "123 Main St, New York, NY 10001, USA" |
| google_place_id | text | Google Places ID — links rating to Google Maps |
| google_rating | float | Google rating, displayed to 1 decimal place |
| google_review_count | integer | Google review count |
| google_hours | jsonb | `{ weekday_text: string[], open_now: bool, periods: [...] }` |
| google_photos | jsonb | Array of Google photo URLs (backup set) |
| photo_url | text | Primary photo URL (own upload or selected Google photo) |
| photo_source | text | "google" or "own" |
| photo_attribution | text | e.g. "Google Maps" |
| object_position | text | CSS `object-position` for photo crop — e.g. "center 30%" |
| roll_style | text | CHECK: Classic American, Scandinavian, Sourdough, Laminated, Japanese Milk Bread |
| frosting_type | text | Legacy single-value field — use `frosting_types` array instead |
| frosting_types | text[] | Array: Cream Cheese, Vanilla Glaze, Brown Butter, Caramel Glaze, Pearl Sugar, Naked, Multiple |
| gluten_free | boolean | Default false |
| dairy_free | boolean | Default false |
| vegan | boolean | Default false |
| price_approx | text | Approximate price per roll — e.g. "$7", "$6.50" |
| mentions | text[] | Press/media mentions. Drives "Featured by" tags. Established outlets only, no social handles. |
| source | text | **Internal only** — where we found the spot. Never wired to UI. |
| review | text | **Internal only** — notes/research. Not displayed. |
| status | text | "open" or "closed". Defaults to "open". |
| visible | boolean | Controls map pin + header count. Pop-ups with no fixed address: `visible = false`, still appear on `/pop-ups`. |
| created_at | timestamptz | Auto-generated |
| updated_at | timestamptz | Auto-generated |

**`source` vs `mentions`:** `source` is internal-only (where we found it). `mentions` drives "Featured by" tags in the UI.

**`status` vs `visible`:** `status = 'closed'` means the bakery is permanently closed. `visible = false` means "don't show on the map / don't count in the header" — used for pop-ups without a permanent address, or spots under review.

### `city_locations` table (global)

Same schema as `locations` but with `city` and `country` columns instead of `neighborhood` and `borough`. Has `price_approx`. Used for the global map and city guides.

Currently seeded: Austin, Boston, Chicago, Copenhagen, London, Los Angeles, Melbourne, Minneapolis, Philadelphia, Portland, San Francisco, Seattle, Stockholm, Sydney, Toronto, Washington DC (168 spots total, ~10–12 per city).

Seed script: `scripts/seed-city-locations.js`

### `reviews` table

| Column | Type | Notes |
|---|---|---|
| id | uuid | Primary key |
| location_id | uuid | FK → locations.id |
| reviewer_name | text | Required |
| reviewer_email | text | Optional, never displayed |
| rating | int | 1–5, required |
| body | text | Min 15 chars, required |
| visited_at | date | Optional |
| roll_style_tried | text | Optional free text |
| status | text | pending / approved / rejected |
| created_at | timestamptz | Auto |

RLS: public SELECT on `status = 'approved'` only. INSERT open to public. UPDATE requires service role.

### `submissions` table

User-submitted spot additions and edit suggestions. Fields: name, address, notes, type, contact_email, dismissed, reviewed_at.

### `analytics_events` table

Insert-only RLS. Fields: event_name, session_id, properties (jsonb), created_at.

### `error_logs` table

Insert-only RLS. Fields: error_type, error_message, stack, url, created_at.

---

## Guide System

### Architecture

All borough, neighborhood, and dietary guides are served by a single template: `app/guides/[slug]/page.tsx`.

Each guide is a `GuideConfig` object in the `GUIDES` record:

```typescript
interface GuideConfig {
  borough?: string;          // filters query to locations.borough
  neighborhood?: string;     // filters query to locations.neighborhood
  dietary?: "gluten_free" | "vegan" | "dairy_free";  // filters by boolean flag
  title: string;
  metaDescription: string;
  twitterDescription?: string;
  maxSpots?: number;
  sections: GuideSection[];  // editorial building blocks
  faqs?: Array<{ q: string; a: string }>;  // → FAQPage schema + visible accordions
}

type GuideSection =
  | { type: "text"; content: ReactNode }   // prose paragraph
  | { type: "spot"; name: string }         // featured GuideSpotCard
  | { type: "more"; heading?: string; max?: number };  // remaining spots as LocationRows
```

`generateStaticParams()` returns all guide slugs → all guides are statically generated at build time.

### JSON-LD pattern

Every guide uses `@graph` to bundle multiple schema types in one `<script>` tag:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Article", "datePublished": "...", "dateModified": "...", "image": "...", "author": {...} },
    { "@type": "BreadcrumbList", "itemListElement": [...] },
    { "@type": "FAQPage", "mainEntity": [...] }  // only if guide.faqs is set
  ]
}
```

Dates must use ISO 8601 with timezone: `"2026-04-08T00:00:00Z"`.

### Adding a new guide

1. Add a `GuideConfig` entry to `GUIDES` in `app/guides/[slug]/page.tsx`
2. Add the slug to `GUIDE_LABELS` and `RELATED` in the same file
3. Add a card to the appropriate section in `app/guides/page.tsx`
4. Add the URL to `app/sitemap.ts`

Standalone guides (price guide, NYC flagship, types guide) have their own page files in `app/guides/[guide-name]/page.tsx`.

---

## City / Global Expansion Architecture

### Current state

The `city_locations` table is already built and seeded with 168 spots across 16 cities. The global map is ready to build — it just needs a new map page that queries `city_locations` instead of `locations`.

### To build a new city site (e.g., cinnamonrolls.london)

1. **Fork the repo** — all infrastructure is identical
2. **Create a new Supabase project** — run migrations 001–015 in order
3. **Seed data** — use `scripts/seed-city-locations.js` as a template; adapt for the new city
4. **Swap the query** — `locations` table → city-specific query; remove borough/neighborhood references; add city-specific neighborhoods
5. **Update env vars** in Vercel — new Supabase URL/keys, same Mapbox token (or new one)
6. **Update `SPEC.md`** — brand, domain, city name, neighborhoods
7. **Build guides** — same `GuideConfig` pattern; neighborhood names change but architecture is identical

### To build the global map (cinnamonrolls.world or similar)

The `city_locations` table is the data source. Key differences from the NYC map:
- Query `city_locations` instead of `locations`
- Group pins by `city` rather than `borough`/`neighborhood`
- Sidebar filter: city selector instead of borough/neighborhood
- Auto-fit bounds: start zoomed out to show all cities; fly to city on selection
- City guide pages at `/guides/best-cinnamon-rolls-{city}` — same `GuideConfig` template, filter by `city`

---

## Migrations

All schema changes live in `supabase/migrations/` as append-only SQL files. Run manually in Supabase SQL Editor (Database → SQL Editor → New query → Run).

| File | What it does |
|---|---|
| `001_create_locations.sql` | `locations` table, RLS, public read policy |
| `002_google_places.sql` | `google_place_id`, `google_rating`, `google_hours` |
| `003_google_review_count.sql` | `google_review_count` |
| `004_review.sql` | Internal `review` text column |
| `005_submissions.sql` | `submissions` + `contact_submissions` tables |
| `006_submissions_status.sql` | `status`, `reviewed_at` on submissions |
| `006_analytics.sql` | `analytics_events` + `error_logs` tables (insert-only RLS) |
| `007_visible_dismissed.sql` | `visible` on locations, `dismissed` on submissions; renames status values to open/closed |
| `008_formatted_address.sql` | `formatted_address` on locations |
| `009_photo.sql` | `photo_url`, `photo_source`, `photo_attribution` |
| `010_google_photos.sql` | `google_photos` jsonb (array of Google photo URLs) |
| `011_city_locations.sql` | `city_locations` table (global cities) |
| `011_roll_attributes.sql` | `roll_style`, `frosting_type`, `gluten_free`, `dairy_free`, `vegan` |
| `012_reviews.sql` | `reviews` table with RLS |
| `013_frosting_types_array.sql` | `frosting_types text[]` (replaces legacy `frosting_type`) |
| `014_locations_price.sql` | `price_approx` on locations + seed prices for 14 NYC spots |
| `015_photo_crop_position.sql` | `object_position` for photo crop control |

---

## Scripts

All scripts are one-off enrichment or data fix tools. Never run at runtime. Run from the project root:

```bash
npx tsx --env-file=.env.local scripts/<script>.ts
```

| Script | Purpose |
|---|---|
| `seed.ts` / `seed-batch5.ts` | Initial + incremental NYC location seeding |
| `seed-city-locations.js` | Seeds all 16 cities into `city_locations` table |
| `enrich-google-places.ts` | Pulls `google_place_id`, `google_rating`, `google_hours` from Google Places Nearby Search |
| `enrich-review-count.ts` | Pulls `google_review_count` from Google Places |
| `enrich-addresses.ts` | Pulls `formatted_address` from Google Places |
| `fetch-google-photos.ts` | Pulls `google_photos` array from Google Places |
| `add-ole-steen-tribeca.ts` | One-off location add (keep as reference pattern) |
| `apply-updates.ts` | Batch data updates |
| `review-plan.py` | Review plan helper for PROCESS.md Heavy Mode gate |

**Google Places enrichment notes:**
- Uses **Nearby Search** (`rankby=distance`), not text search — ensures correct branch for multi-location spots
- Saves **incrementally** (one row at a time) — no data loss if script fails mid-run
- After running, QA in SQL Editor: `select name, google_rating, google_hours->'weekday_text' from locations where visible = true order by name;`

---

## External Integrations

| Service | Purpose | Env var |
|---|---|---|
| Mapbox GL JS | Map rendering, pins, popups (client-side) | `NEXT_PUBLIC_MAPBOX_TOKEN` |
| Supabase | Database, REST API, RLS, webhooks | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| Google Places API | Enrichment scripts only — not called at runtime | `GOOGLE_PLACES_API_KEY` |
| Resend | Email notifications on form submissions + new reviews | `RESEND_API_KEY` |
| GA4 | Standard analytics reporting | `NEXT_PUBLIC_GA4_MEASUREMENT_ID` |

**Supabase webhooks (cinnamonrolls.nyc):**
- `submissions` INSERT → `POST https://cinnamonrolls.nyc/api/notify?secret=<NOTIFY_WEBHOOK_SECRET>`
- `contact_submissions` INSERT → same endpoint

**Notification email:** Set via `NOTIFY_EMAIL` env var (defaults to papa.olivia@gmail.com).

---

## Environment Setup

```bash
# Prerequisites
Node.js >= 18, Git, Vercel account, Supabase account, Mapbox account

# Install
npm install

# Run dev
npm run dev

# Build check
npm run build

# Deploy to production
vercel --prod --yes
```

**All required env vars:**

```
NEXT_PUBLIC_MAPBOX_TOKEN=           # Mapbox access token
NEXT_PUBLIC_SUPABASE_URL=           # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=      # Supabase anon key (public reads)
SUPABASE_SERVICE_ROLE_KEY=          # Service role key (admin/server-only)
ADMIN_TOKEN=                        # Admin dashboard password
GOOGLE_PLACES_API_KEY=              # Google Places (enrichment scripts only)
RESEND_API_KEY=                     # Resend (email notifications)
NOTIFY_WEBHOOK_SECRET=              # Supabase webhook verification secret
NEXT_PUBLIC_GA4_MEASUREMENT_ID=     # GA4 measurement ID
NOTIFY_EMAIL=                       # Email to receive notifications (optional, has default)
```

**Supabase CLI:** Requires `npx supabase login` (PAT). If unavailable, use the dashboard SQL editor directly: `supabase.com/dashboard/project/<project-ref>/sql/new`.

---

## Data Management

### Adding a new location

1. Insert a row in Supabase Table Editor (`locations` table)
2. Required: `name`, `latitude`, `longitude`, `visible = true`
3. Verify coordinates on Google Maps before inserting
4. For multi-location spots: one row per physical location, unique `display_name`, use hyphen separator
5. Run enrichment scripts to pull Google data

### Categorizing a spot

Use the admin categorize page: `/admin-opdl-stfrancis/categorize`

Sets: `roll_style`, `frosting_types`, `gluten_free`, `dairy_free`, `vegan`

---

## Protected Files

```
.env.local                   — secrets, never commit
supabase/migrations/         — append-only, never edit existing files
app/admin-opdl-stfrancis/    — auth-sensitive, modify carefully
```

---

## Design Reference

- **Palette:** `--cr-cream` (#FFF8F0), `--cr-brown` (#8B4513), `--cr-brown-dark` (#3D1C02)
- **Pin icon:** Custom SVG cinnamon roll, 44×44px tap target
- **Font:** Inter throughout. In raw Mapbox popup HTML, reference by name (`'Inter', sans-serif`) — CSS variables don't work inside Mapbox popup strings
- **Map style:** `mapbox://styles/mapbox/light-v11`
- **Sidebar width:** 400px desktop
- **Zoom on pin click:** 14
- **OG image:** 1200×630 via `opengraph-image.tsx`

---

## Edge Cases

**Closed bakeries:** Set `status = 'closed'`, `visible = false` — don't delete rows.

**Pop-ups:** Set `location_type = 'Pop-up'`, `visible = false` if no fixed address (won't appear on map, will appear on `/pop-ups` page). Use `visible = true` if they have a permanent kiosk location.

**Multi-location brands:** One row per physical location. Same `name`, unique `display_name`. The `/locations/[slug]` page groups all rows with the same name slug into one page with multiple cards.

**`frosting_type` vs `frosting_types`:** `frosting_type` is legacy (single value). Always read from and write to `frosting_types` (array). The admin categorize page writes to `frosting_types`.

**Supabase unavailable:** Map loads with no pins — graceful degradation, no broken UI.

---

## SEO Architecture

- **Location pages:** FoodEstablishment JSON-LD with name, address, geo, aggregate rating, dateModified
- **Guide pages:** Article + BreadcrumbList + optional FAQPage JSON-LD (all in one `@graph`)
- **Guides index:** CollectionPage JSON-LD with `hasPart` listing all guides
- **Dates:** Always ISO 8601 with timezone — `"2026-04-08T00:00:00Z"` (not `"2026-04-08"`)
- **Canonical URLs:** Set on every page via `alternates.canonical`
- **Sitemap:** Dynamic, covers all locations + guides + utility pages
- **`/boroughs/*` and `/neighborhoods/*`:** 301 redirect to `/guides/best-cinnamon-rolls-{borough/neighborhood}`

---

## Growth Strategy

**SEO:**
- Location pages, borough guides, neighborhood guides, style/dietary/price guides — all live
- FAQPage schema on flagship + borough guides → expandable accordions in Google SERPs
- Guide cross-linking builds topical authority

**Press & buzz:**
- "Everything is Everything" playbook: passion project + visual hook = press
- Target: TimeOut, Eater, Gothamist, local food Instagram
- NYC food subreddits, TikTok

**Bakery relationships:**
- External links create goodwill and potential backlinks
- "Suggest a spot" form turns community into contributors
