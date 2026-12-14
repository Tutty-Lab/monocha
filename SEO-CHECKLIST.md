# MONOCHA — technical SEO audit

Scope: 47 prerendered pages (DE 17, EN 15, VI 15), plus the noindex 404 page.

## Completed

- [x] Unique localized titles and descriptions; exactly one H1 per page
- [x] Heading hierarchy checked in every main content area
- [x] All 277 image occurrences have alt and positive intrinsic dimensions
- [x] Content image alt text is nonempty; decorative assets may use empty alt
- [x] Image assets and responsive srcsets exist
- [x] Blog social images and image preloads resolve to the actual new assets
- [x] Open Graph/Twitter image descriptions; Open Graph image dimensions
- [x] Canonical URLs and DE/EN/VI/x-default hreflang
- [x] Sitemap for all pages, with image locations and captions
- [x] Removed misleading sitemap lastmod values that changed on every build
- [x] Robots allow production indexing; 404 remains noindex without canonical
- [x] JSON-LD for website, business, article, collection/about and breadcrumbs
- [x] Category FAQ schema reads the same translated accordion rendered to visitors
- [x] 2,216 internal links checked, including cross-page fragment destinations
- [x] Existing HTTPS/host redirects, legacy redirects, compression and caching retained
- [x] No invented review scores, article dates, phone numbers or business claims added

## Verification

`npm run build:production` — PASS

`scripts/check-seo.ts` now checks social-image existence, image preload existence, visible FAQ schema, heading order, image dimensions and cross-page anchors in addition to the existing checks.

## Remaining external checks

- [ ] Deploy this SEO release and verify live HTTP responses
- [ ] Submit/inspect sitemap and indexing in the owner's Google Search Console
- [ ] Measure mobile Core Web Vitals with production traffic/PageSpeed; no performance score was measured in this audit
- [ ] Visual browser review; the browser connection was unavailable during this audit

Structured data validity does not guarantee a Google rich result or ranking. FAQ content remains useful even when Google does not display FAQ rich results for café sites.
