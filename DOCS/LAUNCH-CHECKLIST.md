# Launch Checklist — The Herbert Team Website

Living operational checklist. Update this document before every production release.

| | |
| --- | --- |
| **Domain** | https://www.theherbertteam.com |
| **Repo** | https://github.com/Herby300/TheHerbertTeam |
| **Host** | Vercel (project `the-herbert-team`). Pushing to `main` deploys production; every branch and pull request gets a preview. |
| **Build** | `npm run build` → `dist/` (Astro 4, static) |
| **Last updated** | December 4, 2026 |

**How to use**

1. Walk the list top to bottom before each production release.
2. Check an item only when it has been verified for *this* release. Every box starts unchecked.
3. Leave anything unproven unchecked: "wired in code" is not the same as "verified live."
4. Before merging, record the current production deployment as the rollback point (Vercel → Deployments). Roll back with Vercel Instant Rollback or by reverting the merge commit.

Related docs: `DOCS/BLOG-AUTOMATION.md` (blog publishing), `SITE-OVERVIEW.md`, `README.md`.

---

## Current setup (source of truth: `src/data/site.ts`)

- **Mortgage application:** Planet Home Lending application portal (`site.applyUrl`), opens in a new tab.
- **Booking calendar:** Pivot Point booking widget on `/schedule/` (`site.calendlyUrl`).
- **Forms:** Pivot Point (GoHighLevel) embedded forms (`formIds`, `formBase`); divorce guide uses its own gated form and modal.
- **Google reviews:** Elfsight widget (`site.elfsightReviewsAppId`), loaded after first interaction by `DeferredThirdParty.astro`.
- **Analytics:** GA4 `G-BG0E3R8MG8` and Meta Pixel `497875464066153`, loaded after first interaction or 3.5 seconds.
- **Legal links:** `/privacy-policy/`, `/terms/` and `/licensing/` redirect to Planet Home Lending's pages (`vercel.json`).
- **URLs:** trailing slash everywhere (`/about/`); slashless URLs 308-redirect once.
- **Blog publishing:** see `DOCS/BLOG-AUTOMATION.md`. Production builds hide posts dated after today (America/Chicago); preview builds show them with a "Scheduled" banner and are `noindex`.

---

## Website functionality

- [ ] Homepage loads in the agreed order: opening message, Latest from the Blog (newest live post plus two), community guides, move-up strategies, divorce paths, VA and first-time buyer resources, About, Google reviews, contact
- [ ] Header: Move Up · Divorce · Buy · Loans · Communities · Blog · About; no overflow at 1024, 1280 and 1440px; Blog visible at every width
- [ ] Dropdowns open on hover and by keyboard (Enter/Space, Escape closes)
- [ ] Mobile menu opens, closes and routes correctly
- [ ] Mobile contact bar (Call · Text · Schedule) shows below 1024px and doesn't cover footer content, the Elfsight widget or the divorce guide modal at 360 and 390px
- [ ] Loan Programs hub and all program pages load
- [ ] Solutions hub and all solution pages load, including Keep Your Home as a Rental
- [ ] Community directory, three county hubs and six city guides load; each city is linked from every county hub it belongs to
- [ ] Resources, calculator, FAQ, blog index and blog posts load; BlogCard has one link per card
- [ ] About, Contact, Reviews, Partners, Apply and Schedule load
- [ ] `/privacy-policy`, `/terms` and `/licensing` reach Planet Home Lending's pages
- [ ] 404 page renders for a bad URL
- [ ] Phone links dial `tel:+17607153434`; text links open `sms:+17607153434`
- [ ] Email links open `mailto:jason@theherbertteam.com`
- [ ] Footer compliance block present (dual NMLS, Equal Housing, not-a-commitment)
- [ ] Elfsight reviews visible on the homepage and `/reviews/`

---

## Forms and calendar

- [ ] Contact form submits and lands in Pivot Point
- [ ] Partner forms submit (realtor, financial advisor, divorce attorney, builder)
- [ ] Divorce guide modal form submits and redirects to its thank-you page
- [ ] First-Time Home Buyer's Playbook form submits and redirects to its thank-you page
- [ ] Newsletter form submits
- [ ] Booking calendar opens and can complete a test appointment
- [ ] Apply opens the Planet application portal in a new tab from the header, `/apply` and page CTAs
- [ ] Test leads deleted from Pivot Point afterwards

---

## Mobile

- [ ] Homepage at 360 and 390px
- [ ] Forms usable on phone (fields, submit, keyboard)
- [ ] Schedule / booking usable on phone
- [ ] Reviews widget usable on phone
- [ ] Tap targets ≥ 44px on primary actions
- [ ] No horizontal overflow on `/`, `/apply/`, `/contact/`, `/loan-programs/`, `/reviews/`, `/communities/`
- [ ] A test text and a test call from the mobile bar reach Jason

---

## SEO

- [ ] `npm run build` completes with zero errors
- [ ] `VERCEL_ENV=production npm run build` then `npm run audit:seo` — 0 blockers (the audit skips `noindex` pages, so audit a production-mode build)
- [ ] `npm run check` — 0 errors
- [ ] Sitemap generated (`sitemap-index.xml`) with blog `<lastmod>`; no future-dated posts in a production build
- [ ] Every internal link ends with a slash; canonical equals the landing URL; no redirect loops
- [ ] Preview deployments are `noindex`
- [ ] `FAQPage` schema only on pages with visible FAQs
- [ ] Canonical host is `www.theherbertteam.com`; apex redirects to `www`
- [ ] Sitemap resubmitted in Google Search Console after structural changes

---

## Analytics

- [ ] Meta Pixel fires PageView on a live page
- [ ] GA4 realtime / DebugView shows traffic
- [ ] Pivot Point form completion fires `generate_lead` (Meta Lead) for the form that sent it
- [ ] Divorce guide completion fires `download_guide`
- [ ] Apply CTAs fire `begin_application`
- [ ] Schedule CTAs fire GA4 `schedule_click` only (no Meta Schedule on a click)
- [ ] Phone and text clicks fire `phone_click`
- [ ] `/thank-you` does not fire a lead on page load

---

## Production deployment

- [ ] All work on one branch and one pull request; Vercel preview approved by Jason
- [ ] Current production deployment recorded as the rollback point
- [ ] Merged to `main`; Vercel production deploy succeeds
- [ ] Smoke test production `/`, `/apply/`, `/schedule/`, `/contact/`, `/reviews/`, `/communities/`
- [ ] Confirm Elfsight and the booking widget on the production domain
- [ ] After merge, run the "Publish approved posts" workflow by hand in dry-run mode and check the result

---

## Post-launch

- [ ] Monitor Meta and GA4 for 24–48 hours of real traffic
- [ ] Confirm at least one real (or controlled) form lead arrives end to end
- [ ] Lighthouse on live `/` and a community guide

### Backlog (not launch blockers)

- More community guides in the same three counties
- Tracking completed bookings (needs a Pivot Point confirmation signal)
- Family photo; dedicated image for Keep Your Home as a Rental (currently uses the investor/DSCR image)

### Known intentional decisions (ask before changing)

- Written reviews may stay anonymized until permissioned names exist
- `/reviews/` video section stays hidden until YouTube IDs are added
- Buy Now, Sell Later copy follows Planet's public Purchase EDGE page; no cost-comparison claims

---

## Pre-release command gate

Run from the project root before deploying:

```bash
npm ci
npm run check
npm run build
npm run audit:seo
npm run check:contrast
```

All should pass (run `audit:seo` against a production-mode build). Then walk the unchecked items that apply to this release.

---

## Release log

| Date | Release | Notes | Owner |
| --- | --- | --- | --- |
| 2026-08-01 | Pre-launch | Calendar, apply URL, reviews widget and Apply CTA verified in codebase / local build | — |
| | | | |
