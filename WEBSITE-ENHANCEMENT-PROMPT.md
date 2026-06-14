# Beacon & Ledger Website Enhancement Prompt

> Use this prompt in a fresh session with the beaconledger-website folder connected.
> Read the CLAUDE.md first, then execute this prompt section by section.

---

## Context

The Beacon & Ledger marketing website (Astro static site, Tailwind CSS, deployed to Vercel) is approximately 35% complete. The structure is solid — homepage, about, services hub, two ICP pages (startups + established), contact, and a scaffolded news section all exist with good structured data and SEO meta.

**What's missing falls into 4 categories:**

1. **Missing pages** that break the site (dead links, legal compliance)
2. **SEO infrastructure** needed to actually rank and be found
3. **Conversion & lead capture** mechanisms to turn visitors into leads
4. **Tracking setup** to measure whether any of this is working

---

## PHASE 1 — Fix Broken & Missing Pages (Priority: Immediate)

### 1.1 Create Privacy Policy page
The footer links to `/privacy-policy` but the page doesn't exist. Create `src/pages/privacy-policy.astro` with:
- GDPR-compliant privacy policy for a UK accounting firm
- Sections: what data we collect, why, how we store it, cookies (note: GA4 runs cookieless), third-party processors (Calendly, Xero, Formspree), data subject rights, ICO registration reference `[PLACEHOLDER]`
- Use the same BaseLayout, navy header section, white content area pattern as other pages
- Add `noindex: false` — privacy pages should be indexable for trust signals

### 1.2 Create Terms of Engagement page
Footer links to `/terms` but page doesn't exist. Create `src/pages/terms.astro` with:
- Standard UK accounting practice terms of engagement
- Sections: scope of services, client responsibilities, fees and payment, confidentiality, data protection, limitation of liability, termination, complaints procedure, regulatory information (AAT, ACCA)
- Same layout pattern

### 1.3 Wire up the contact form
The contact form currently POSTs to `/thank-you` but has no backend. Update:
- Sign up for Formspree (free tier: 50 submissions/month)
- Update `contact.astro` form action to `https://formspree.io/f/YOUR_FORM_ID`
- Keep the redirect to `/thank-you` via Formspree's `_next` field
- Add a hidden honeypot field for spam protection

---

## PHASE 2 — SEO Infrastructure (Priority: High)

### 2.1 Create individual service landing pages
Currently all 6 service cards on the homepage and services page link to `/services` — a massive missed SEO opportunity. Each service keyword ("startup bookkeeping UK", "VAT returns for startups", etc.) should have its own page. Create these pages:

```
src/pages/services/bookkeeping.astro
src/pages/services/vat-returns.astro
src/pages/services/payroll.astro
src/pages/services/corporation-tax.astro
src/pages/services/management-accounts.astro
src/pages/services/business-advisory.astro
```

Each page should follow the pattern of `for-startups.astro`:
- Navy hero section with H1 targeting the service keyword
- What's included section
- Why B&L section (differentiators)
- FAQ section with FAQPage schema markup (4-5 questions per service)
- BookingSection component
- Teal CTA banner

**Target keywords per page:**
- Bookkeeping: "startup bookkeeping UK", "Xero bookkeeping service"
- VAT: "VAT returns for startups UK", "MTD VAT filing service"
- Payroll: "payroll service for small business UK", "PAYE setup for startups"
- Corporation Tax: "corporation tax filing UK", "CT600 annual accounts"
- Management Accounts: "management accounts for startups", "monthly financial reporting"
- Business Advisory: "startup business advisor UK", "financial advisory for founders"

### 2.2 Create a blog/insights infrastructure
The news section is scaffolded but has no content. Until Supabase is ready (Phase 2 of the overall project), create a simple Astro content collection for blog posts:

1. Create `src/content/config.ts` defining a `blog` collection schema
2. Create `src/content/blog/` directory
3. Write 3 initial blog posts as `.md` files (these are the same titles already shown on the homepage as "coming soon"):
   - `what-every-startup-founder-needs-to-know-first-year-accounts.md`
   - `do-you-need-to-register-for-vat-plain-english-guide.md`
   - `how-to-pay-yourself-limited-company-salary-vs-dividends.md`
4. Create `src/pages/blog/[slug].astro` for individual post pages
5. Update `src/pages/news/index.astro` to pull from the content collection
6. Each post should have: proper meta description, OG tags, Article schema markup, internal links to relevant service pages, and a CTA to book a call

**Blog post structure:**
- 1000-1500 words each
- H2/H3 subheadings targeting long-tail keywords
- Internal links to service pages
- "Book a free call" CTA at the end
- Author: Femi Dieni (with link to /about for E-E-A-T)

### 2.3 Add BreadcrumbList schema to all pages
Only the services index has breadcrumb schema. Add BreadcrumbList JSON-LD to every page. Update BaseLayout to accept a `breadcrumbs` prop and auto-generate the schema.

### 2.4 Enhance robots.txt for 2026 crawlers
Update `public/robots.txt` to include AI crawler directives:

```
User-agent: *
Allow: /
Disallow: /thank-you

User-agent: GPTBot
Disallow: /

User-agent: ChatGPT-User
Disallow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: https://beaconledger.com/sitemap-index.xml
```

---

## PHASE 3 — Conversion & Lead Capture (Priority: High)

### 3.1 Create a lead magnet
Build a downloadable "Startup Finance Checklist" PDF:
- Title: "The Startup Finance Checklist: 15 Things to Get Right Before You Start Trading"
- Gate it behind an email capture form (connect to MailerLite via the existing MCP connector)
- Create a dedicated landing page: `src/pages/resources/startup-finance-checklist.astro`
- Add a banner/callout for this on the homepage between the services and testimonials sections
- Add it as a CTA in blog posts

### 3.2 Create a Pricing / Packages page
Research shows prospects leave if they can't see pricing. Create `src/pages/pricing.astro` with:
- 2-3 transparent package tiers (Starter / Growth / Scale or similar)
- "Starting from £X/month" — even ballpark ranges help
- What's included in each tier
- "Book a call for exact pricing" CTA (not all pricing needs to be exact)
- Add "Pricing" to the Header nav between Services and About
- **Note:** Check with CFO for approved pricing before making live. Use `[PLACEHOLDER]` prices initially.

### 3.3 Add a Case Studies section
Create `src/pages/case-studies.astro` (even if it starts with 1-2 anonymised examples):
- Structure: Challenge → What we did → Result
- Include metrics where possible ("saved 10 hours/month", "set up in 5 days")
- Link from homepage, services pages, and about page
- This builds E-E-A-T (Experience) signals for Google

### 3.4 Add email newsletter signup to the footer
Add a simple email capture field to `Footer.astro`:
- "Get startup finance tips — no spam, just clarity."
- Single email field + submit button
- Connect to MailerLite group

---

## PHASE 4 — Tracking & Growth Measurement (Priority: Critical for objectives)

### 4.1 Set up GA4 properly
1. Create a GA4 property at analytics.google.com
2. Get the Measurement ID (G-XXXXXXX)
3. Replace `G-XXXXXXXXXX` in `BaseHead.astro` with the real ID
4. Configure these GA4 events:
   - `generate_lead` — fires when Calendly booking is completed
   - `form_submit` — fires when contact form is submitted
   - `lead_magnet_download` — fires when checklist is downloaded
   - `click_whatsapp` — fires when WhatsApp button is clicked
   - `click_phone` — fires when phone number is clicked

### 4.2 Track Calendly bookings in GA4
Add a Calendly event listener to `BaseLayout.astro`:
```javascript
window.addEventListener('message', function(e) {
  if (e.origin === 'https://calendly.com') {
    if (e.data.event === 'calendly.event_scheduled') {
      gtag('event', 'generate_lead', {
        event_category: 'booking',
        event_label: 'calendly_scheduled',
        value: 1
      });
    }
  }
});
```

### 4.3 Set up Google Search Console
1. Verify domain ownership (DNS TXT record or HTML file method)
2. Submit sitemap: `https://beaconledger.com/sitemap-index.xml`
3. Link GSC to GA4 (Admin → Product Links → Search Console)
4. Monitor: impressions, clicks, average position, and CTR for target keywords

### 4.4 Track phone and WhatsApp clicks
Add `onclick` event tracking to phone number links in Header and Footer:
```javascript
gtag('event', 'click_phone', { event_category: 'contact', event_label: 'header' });
```
Same for WhatsApp FAB:
```javascript
gtag('event', 'click_whatsapp', { event_category: 'contact' });
```

### 4.5 Add UTM parameter support
Create a utility script that:
- Reads UTM parameters from the URL on page load
- Stores them in sessionStorage
- Appends them as hidden fields to the contact form
- This lets you track which campaigns drive form submissions

---

## PHASE 5 — Polish & Launch Readiness

### 5.1 Create OG image
Design a 1200×630px social share image with:
- Navy background (#15213C)
- "Beacon & Ledger" wordmark
- "Your startup's financial partner from day one."
- Teal accent line
- Save as `/public/og-image.png`

### 5.2 Replace all placeholder content
Search for `[PLACEHOLDER` across the codebase and systematically address each one:
- Phone number → get virtual Manchester number
- WhatsApp number → Femi's WhatsApp
- GA4 ID → from GA4 dashboard
- ICO number → from ICO certificate
- Testimonials → collect 3 real testimonials from existing clients
- Trust badges → download real AAT, ACCA, Xero SVGs

### 5.3 Performance audit
Run Lighthouse on every page. Target:
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

Fix any issues (likely: image optimization, missing alt text, font loading strategy).

---

## Execution Order (Recommended)

| Priority | Phase | Why |
|---|---|---|
| 1st | Phase 1 (broken pages) | Dead links hurt SEO and trust immediately |
| 2nd | Phase 4.1-4.3 (tracking) | Can't measure anything without this |
| 3rd | Phase 2.1 (service pages) | Biggest SEO impact — 6 new keyword-targeted pages |
| 4th | Phase 2.2 (blog posts) | Content is the long-term SEO engine |
| 5th | Phase 3.2 (pricing) | Biggest conversion impact per research |
| 6th | Phase 3.1 (lead magnet) | Captures visitors who aren't ready to book yet |
| 7th | Phase 5 (polish) | Final sweep before go-live |

---

## Success Metrics (How You'll Know It's Working)

| Metric | Tool | Target (3 months post-launch) |
|---|---|---|
| Organic impressions | Google Search Console | 5,000+/month |
| Organic clicks | Google Search Console | 300+/month |
| Calendly bookings | GA4 generate_lead event | 10+/month |
| Form submissions | GA4 form_submit event | 5+/month |
| Avg position for "startup accountant UK" | GSC | Top 20 |
| Bounce rate | GA4 | Below 60% |
| Pages per session | GA4 | 2.5+ |
