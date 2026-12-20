# Beacon & Ledger — Marketing Website (beaconledger.com)

## What this project is

The official marketing website for Beacon & Ledger Accounting and Consulting Ltd — an Astro static site targeting startup founders who need a close business advisor and financial partner, not just an accountant.

**Deploy target:** Vercel
**Local dev:** `npm run dev` → http://localhost:4321
**Build check:** `npm run build`

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Astro | Pure HTML output — best for SEO and fast load |
| Styling | Tailwind CSS | Utility-first, consistent spacing |
| Fonts | Plus Jakarta Sans (headings) + Inter (body) | Via Google Fonts in BaseHead.astro |
| Deployment | Vercel via `@astrojs/vercel` adapter | Static CDN hosting |
| Booking | Google Calendar appointment page ("30 minutes with Femi"), linked from `src/lib/booking.ts` | `https://calendar.app.google/Ui4W9MeLtBAJDM23A` |
| Analytics | Google Analytics 4 | Placeholder `G-XXXXXXXXXX` in BaseHead.astro |
| News CMS | Supabase (Phase 2) | Not yet wired — /news page is scaffolded only |

**Do NOT:**
- Add React, Next.js, or any SPA framework to this project
- Add a backend/API layer — this is a static site
- Ship a build with errors — fix all TypeScript/Astro errors before committing

---

## Design System

| Token | Value |
|---|---|
| Navy (primary bg) | `#15213C` |
| Teal (accent) | `#53E9C5` |
| Slate (muted text) | `#5C6478` |
| Section bg (light) | `#F4F5F7` |
| WhatsApp green | `#25D366` |
| Font — headings | Plus Jakarta Sans |
| Font — body | Inter |

---

## Project Structure

```
src/
├── components/
│   ├── BaseHead.astro        # SEO meta, GA4 script, bookCall() helper, fonts
│   ├── Header.astro          # Sticky nav — always navy bg, phone number + CTA
│   ├── Footer.astro          # Links, credentials, Companies House number
│   ├── HeroSection.astro     # Homepage hero — H1 is locked (see Key Decisions)
│   ├── TrustBar.astro        # AAT / ACCA / Xero / ICO / ACSP trust badges
│   ├── ServiceCard.astro     # Reusable service card component
│   ├── TestimonialCard.astro
│   ├── TeamMemberCard.astro
│   ├── BookingCard.astro     # "See available times" card → Google booking page
│   └── BookingSection.astro  # CTA section with booking embed
├── layouts/
│   └── BaseLayout.astro      # Page shell: Header + slot + Footer + WhatsApp FAB
├── pages/
│   ├── index.astro            # Homepage
│   ├── about.astro            # Femi's story + team + credentials
│   ├── contact.astro          # Booking card (primary) + contact form (fallback)
│   ├── thank-you.astro        # Post-form confirmation (noindex)
│   ├── news/index.astro       # News index — Phase 2 Supabase integration
│   └── services/
│       ├── index.astro         # Services overview
│       ├── for-startups.astro  # Primary ICP page
│       └── for-established.astro
└── styles/
    └── global.css
public/
└── images/
    └── femi-dieni-full.jpg     # Real headshot (About page)
```

---

## Key Decisions — Do Not Change Without Board Approval

| Decision | Value |
|---|---|
| **Homepage H1** | "Your startup's financial partner from day one." — board approved, locked |
| **Primary ICP** | Startups — "business advisor and partner to startups, helping them establish" |
| **Location** | Birmingham, working UK-wide |
| **Booking tool** | Google Calendar appointment schedules (owner decision, 11 December 2026; replaced Calendly). One link, in `src/lib/booking.ts` |
| **Framework** | Astro static — not Next.js, not React |
| **Booking URL** | `https://calendar.app.google/Ui4W9MeLtBAJDM23A` (from `src/lib/booking.ts`) |
| **Companies House** | 16537737 |
| **Registered name** | Beacon & Ledger Accounting and Consulting Ltd |

---

## Placeholders — Replace Before Launch

Search for `[PLACEHOLDER` anywhere in the codebase to find all outstanding items.

| Item | File(s) | What's needed |
|---|---|---|
| Phone number | `Header.astro`, `Footer.astro`, `contact.astro` | Real number — recommend a virtual Manchester number (bOnline ~£5/mo) to protect personal mobile |
| WhatsApp number | `BaseLayout.astro` — `wa.me/447000000000` | Femi's WhatsApp number |
| GA4 Measurement ID | `BaseHead.astro` — `G-XXXXXXXXXX` | From Google Analytics dashboard |
| ICO registration number | `Footer.astro` | From ICO registration certificate |
| AAT logo SVG | `TrustBar.astro` | Download from AAT member portal |
| ACCA logo SVG | `TrustBar.astro` | Download from ACCA member portal (logo@accaglobal.com) |
| Xero Partner badge | `TrustBar.astro` | Download from Xero Partner Central |
| 3 client testimonials | `index.astro`, `for-startups.astro` | Real name + company + 2-sentence quote |
| Contact form endpoint | `contact.astro` | Wire to Formspree or similar form service |
| OG image | `/public/og-image.png` | 1200×630px social share image |
| Favicon | `/public/favicon.svg` | Replace "B" monogram with real logo |

---

## Phase 2 — News Section (Supabase)

The `/news/index.astro` page is scaffolded with a comment showing exactly what Supabase query to add.

To complete:
1. Create `news_articles` table in Supabase (schema in agent memory: `agents/cto/memory/website-rebuild-plan-2026-06.md`)
2. Add `SUPABASE_URL` + `SUPABASE_ANON_KEY` to Vercel environment variables
3. Create `/src/pages/news/[slug].astro` for individual article pages
4. Update News Scout agent (in B&L agent system) to write to Supabase instead of Gmail drafts

---

## SEO Setup (post-launch)

In order:
1. **Google Search Console** — verify domain, submit `/sitemap-index.xml` (auto-generated by `@astrojs/sitemap`)
2. **Google Analytics 4** — replace `G-XXXXXXXXXX` in `BaseHead.astro`
3. **Ahrefs Webmaster Tools** (free tier) — backlinks + keyword ranking

---

## Deploy to Vercel

```bash
# Install Vercel CLI (first time only)
npm i -g vercel

# Deploy
vercel --prod
```

Set these in Vercel dashboard when Phase 2 is ready:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

---

## Related Projects

| Project | Path | Purpose |
|---|---|---|
| B&L Agent System | `/Users/femi/Projects/Beacon & Ledger` | CEO/CMO/CTO/COO/CFO agents — strategy, content, ops |
| bl-dashboard | `/Users/femi/Projects/bl-dashboard` | Internal ops dashboard — leads, revenue, content |
| Ordinect (SaaS app) | `/Users/femi/Projects/practice_manager` | Practice management SaaS — React + Vite + TanStack Router |

Agent strategy docs live in the B&L Agent System project under `agents/*/memory/`. The full website rebuild plan is at `agents/cto/memory/website-rebuild-plan-2026-06.md`.
