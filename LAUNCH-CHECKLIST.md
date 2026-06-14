# Launch Checklist — Beacon & Ledger Website

Generated after the Phase 1–5 enhancement build. Everything below is code-complete
and building (22 pages); these are the items that need **your input or an external
account** before go-live. Search the codebase for `PLACEHOLDER` to jump to each.

---

## 🔴 Blockers — must do before launch

### Credentials & contact details
- [ ] **Phone number** — `Header.astro`, `Footer.astro`, `contact.astro`, `index.astro` (schema). Recommend a virtual Manchester number.
- [ ] **WhatsApp number** — `BaseLayout.astro` (`wa.me/447000000000`).
- [ ] **ICO registration number** — `Footer.astro`, `privacy-policy.astro`, `about.astro`.

### Forms & email (external accounts)
- [ ] **Formspree** — sign up (free: 50/mo), create a form, replace `YOUR_FORM_ID` in `contact.astro`.
- [ ] **MailerLite — lead magnet form** — create a group + embedded form; replace `MAILERLITE_FORM_ACTION` in `resources/startup-finance-checklist.astro`.
- [ ] **MailerLite — newsletter form** — create a "Newsletter" group + form; replace `NEWSLETTER_FORM_ACTION` in `Footer.astro`.
  - _Both MailerLite forms can be wired via the MailerLite MCP connector — ask Claude to set them up._
- [ ] **Lead magnet PDF** — produce the actual "Startup Finance Checklist" PDF (content is in `resources/startup-finance-checklist.astro` under "What's inside"). Either host at `/public/downloads/startup-finance-checklist.pdf` or deliver via a MailerLite automation on signup.

### Analytics & Search (Phase 4)
- [ ] **GA4 Measurement ID** — replace `G-XXXXXXXXXX` in `BaseHead.astro` (2 places). Events are already wired: `generate_lead`, `form_submit`, `lead_magnet_download`, `newsletter_signup`, `click_phone`, `click_whatsapp`.
- [ ] **Google Search Console** — verify domain, submit `https://beaconledger.com/sitemap-index.xml`, link to GA4.

### Pricing (needs sign-off)
- [ ] **Pricing page** — `pricing.astro` has `£[PLACEHOLDER]` prices and a visible "not live" notice. **CFO to confirm prices and inclusions, then remove the notice.**

### Trust & social proof
- [ ] **Real testimonials** (×3) — `index.astro`, `services/for-startups.astro`. Remove the placeholder warning notes.
- [ ] **Trust badge SVGs** — AAT, ACCA, Xero Partner in `TrustBar.astro` (and the Xero callout in `for-startups.astro`).
- [ ] **Case studies** — `case-studies.astro` uses anonymised examples; replace with real, client-approved ones and remove the notice.
- [ ] **Team photos / details** — `TeamMemberCard.astro`, `about.astro`.

---

## 🟡 Recommended before / shortly after launch

- [ ] **Terms & Privacy review** — `terms.astro` and `privacy-policy.astro` are solid GDPR/UK-practice drafts but should be reviewed by a professional. Confirm the third-party processor list matches the tools actually used.
- [ ] **Lighthouse audit** — run on every page; target Perf 95+, A11y 100, Best Practices 100, SEO 100. (Font preconnect, OG image, and favicons are already in place.)
- [ ] **OG image** — a branded `og-image.png` (1200×630) was generated from `og-image.svg`. Swap for a designed version if desired.
- [ ] **Favicon** — `favicon.svg`/`favicon.png` are the "B" monogram; replace with the real logo when available.

---

## ✅ Done in this build

**Phase 1** — Privacy Policy, Terms of Engagement, contact form wired to Formspree (with honeypot + `_next` redirect).
**Phase 2** — 6 keyword-targeted service pages (`/services/*`), blog content collection + 3 posts + `/blog/[slug]`, news index pulling from the collection, BreadcrumbList schema (auto via `BaseLayout` `breadcrumbs` prop + per-page graphs), AI-crawler `robots.txt`.
**Phase 3** — Lead-magnet landing page + homepage banner + blog CTAs, Pricing page + nav link, Case Studies page, footer newsletter signup.
**Phase 4** — GA4 event tracking, Calendly booking listener, phone/WhatsApp click tracking, UTM capture → sessionStorage → injected into forms (all in `components/Analytics.astro`).
**Phase 5** — Real OG image PNG, favicon.png + apple-touch-icon, font preconnect, this checklist.

> Build command: `npm run build` · Local dev: `npm run dev` (http://localhost:4321)
