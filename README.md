# cinnamonrolls.nyc

An interactive map of NYC's best cinnamon rolls — find one near you, save your favourites, or let the site surprise you. Built to be replicated for other cities.

**Live:** https://cinnamonrolls.nyc

---

## Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js (App Router, TypeScript strict) |
| Map | Mapbox GL JS |
| Database | Supabase (Postgres) |
| Hosting | Vercel |
| Email | Resend |
| Analytics | GA4 + Supabase event log |

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build + type check
vercel --prod --yes  # deploy to production
```

### Environment variables

```
NEXT_PUBLIC_MAPBOX_TOKEN=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_TOKEN=
GOOGLE_PLACES_API_KEY=
RESEND_API_KEY=
NOTIFY_WEBHOOK_SECRET=
NEXT_PUBLIC_GA4_MEASUREMENT_ID=
NOTIFY_EMAIL=                      # optional, defaults to papa.olivia@gmail.com
```

### Run a migration

Paste the SQL from `supabase/migrations/` into Supabase → Database → SQL Editor → New query → Run. Run in order (001 → 015).

---

## Project Structure

```
app/
  page.tsx                          # Homepage (map)
  layout.tsx                        # Root layout: GA4 snippet, fonts, footer, ErrorBoundary
  not-found.tsx                     # Custom 404
  about/                            # About + contact form
  submit/                           # Add a spot / suggest an edit
  today/                            # All spots open today
  pop-ups/                          # Pop-up spots (ignores visible, queries by location_type)
  locations/[slug]/                 # Individual bakery pages (SEO, reviews)
  guides/
    page.tsx                        # Guides index
    [slug]/page.tsx                 # Borough/neighborhood/dietary guides (template)
    best-cinnamon-rolls-nyc/        # Flagship NYC guide (standalone)
    best-value-cinnamon-rolls-nyc/  # Price guide (standalone)
    types-of-cinnamon-rolls/        # Roll style education (standalone)
  ig-generator/                     # Internal Instagram post generator
  admin-opdl-stfrancis/             # Admin dashboard (password-protected)
    categorize/                     # Set roll_style, frosting_types, dietary flags
  api/
    reviews/                        # GET approved reviews, POST new review
    notify/                         # Supabase webhook → Resend email
    auth-ig/                        # Instagram auth helper
    admin-opdl-stfrancis/           # Admin API routes (submissions, locations, reviews, logout)
  sitemap.ts                        # Dynamic sitemap
  robots.ts                         # robots.txt
  opengraph-image.tsx               # OG image (1200×630)

components/
  Map.tsx                           # Mapbox map, pins, popups
  MapPageClient.tsx                 # Map page state: filters, nearby, saved, search
  Sidebar.tsx                       # Desktop sidebar
  MobileBottomSheet.tsx             # Mobile bottom sheet
  MobileActionBar.tsx               # Mobile action bar
  SearchPanel.tsx                   # Filter panel
  Header.tsx                        # Site header with location count
  Footer.tsx                        # Desktop footer
  MobileFooter.tsx                  # Mobile footer
  GuideSpotCard.tsx                 # Featured spot card used in guides
  LocationRow.tsx                   # Compact spot row used in guide "more" sections
  ReviewsSection.tsx                # Visitor reviews display + submission form (client)
  ShareButton.tsx                   # Web Share API / clipboard fallback
  ErrorBoundary.tsx                 # React error boundary
  OutboundLink.tsx                  # External link wrapper (fires analytics event)
  AnalyticsInit.tsx                 # session_start + web vitals on mount
  LocationPageTracker.tsx           # location_page_viewed on mount
  BackToMapLink.tsx                 # "← Back to map" link with analytics

lib/
  supabase.ts                       # Supabase anon client
  supabase-admin.ts                 # Supabase service role client
  analytics.ts                      # trackEvent(), logError(), initAnalytics()
  location-slug.ts                  # Slug generation for /locations/[slug] URLs

supabase/migrations/                # Append-only SQL schema files (001–015)
scripts/                            # One-off enrichment + data fix scripts
tasks/todo.md                       # Session log, task tracker, lessons learned
SPEC.md                             # Full product + technical specification
PROCESS.md                          # Working process and rules
```

---

## Key Operations

### Add a new NYC location

1. Insert a row in Supabase Table Editor (`locations` table, `visible = true`)
2. Required: `name`, `latitude`, `longitude`
3. Verify coordinates on Google Maps before inserting
4. Run Google Places enrichment:
   ```bash
   npx tsx --env-file=.env.local scripts/enrich-google-places.ts
   ```
5. Set `roll_style`, `frosting_types`, dietary flags via admin: `/admin-opdl-stfrancis/categorize`

### Add a new guide

1. Add `GuideConfig` to `GUIDES` in `app/guides/[slug]/page.tsx`
2. Add to `GUIDE_LABELS` and `RELATED` in same file
3. Add card to `app/guides/page.tsx`
4. Add URL to `app/sitemap.ts`

See `SPEC.md → Guide System` for full details.

---

## Docs

- [`SPEC.md`](./SPEC.md) — full product + technical specification, data model, expansion guide
- [`PROCESS.md`](./PROCESS.md) — working process and rules
- [`tasks/todo.md`](./tasks/todo.md) — session log, task tracker, lessons learned
