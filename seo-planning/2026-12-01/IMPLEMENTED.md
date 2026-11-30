# Three priority pages: December 1, 2026

The changes are local only. No commit, push, production deployment or indexing submission was made.

## Review on localhost

- http://127.0.0.1:3010/solutions/appliance-repair-marketing/
- http://127.0.0.1:3010/solutions/landscaping-ppc-management/
- http://127.0.0.1:3010/resources/custom-home-builder-seo-tips/

Start again from the website directory with `npm run dev -- --port 3010` if needed. The current development server is running on port 3010 and the local preview remains noindex.

## Changes

- Preserved the existing layout, colors, original concept covers, diagrams and URLs.
- Sharpened the page titles, descriptions and hero copy for the U.S. business-owner intent observed in Search Console.
- Added appliance marketing channel decisions, landscaping search-to-estimate examples and a custom-home-builder keyword-to-page map. Examples are identified as planning ideas, not measured keyword volumes.
- Connected each hero's free-review action to the existing on-page lead form with a matching trade-specific heading. Pricing and consultation paths remain available.
- Added one unique AI-generated editorial image per page, bringing each page to three meaningful content images. Each has descriptive alt text, a context caption, explicit dimensions and lazy loading.
- Prepared 1200 × 800 WebP assets (about 123 / 213 / 281 KiB), refreshed three 1200 × 630 social previews and registered image metadata.
- Regenerated HTML and Markdown from the same editorial source. The Markdown also contains the free-review action.
- Preserved Service schema on the two commercial pages and BlogPosting on the builder guide, with matching visible FAQs, breadcrumbs and ImageObject metadata. Updated modification dates and sitemap image discovery flow through the existing page registry.
- Made the editorial decision tables horizontally scrollable within their containers on mobile.

## Image files and prompts

New assets are in `website/public/editorial/buyer-guides/`:

- `appliance-repair-consultation.webp`
- `landscaping-project-consultation.webp`
- `custom-home-project-story.webp`

Generated with the built-in image_gen tool, not the supplied API key. Complete prompts and original source paths are in `website/scripts/priority-support-art-provenance.json`. The scenes are labeled as illustrations/concepts, not client-project evidence. The earlier covers and diagrams were retained.

## Validation

- TypeScript, optimized production build and all 43 tests passed.
- Local route checker: three HTML pages and their Markdown routes; 21 internal destinations; 17 image assets; no failures.
- One H1 per target page and ordered H2/H3 headings; no heading-level skips observed.
- Desktop and 390px mobile: no horizontal page overflow; images load; FAQ interaction works; all three free-review actions reach the existing form.
- Canonical, local noindex, JSON-LD, visible FAQ parity, Markdown links and sitemap entries passed.
- No form was submitted and no real email delivery or automatic calendar booking was tested.
- Development warnings: existing logo sizing; programmatic scrolling to below-fold images can trigger a development LCP warning. The supporting images remain lazy-loaded because they are below the fold.

Detailed route output: `priority-route-validation.json`. Search evidence: `search-console-baseline.json`.

## SEO baseline and next steps

OpenSEO's connected Search Console property reports 525 U.S. web impressions and zero clicks for these three pages in November 1–28, 2026 (final data). Average page positions: appliance 38.7, landscaping 37.5, builder 38.6. These are historical averages, not live rank checks. The builder query “seo for custom home builders” averaged 14.7 on 28 impressions; “landscaping ppc agency” averaged 20.1 on 15 impressions. Keyword-volume lookup failed due to insufficient OpenSEO credits. No volume, difficulty or traffic forecast was invented.

After the owner publishes: verify production directives/canonical URLs, inspect the three existing URLs in Search Console, record the release date, then compare equivalent 28-day U.S. query/page windows and accepted inquiries. Google decides indexing, snippets, image selection and rankings. More images, a fixed heading count, schema or Markdown do not guarantee first-page placement or a deadline.

Research and implementation report: https://app.openseo.so/p/5bd59979-fb03-4354-960a-f8d85fb2b3e1/reports/669883fa-1835-4109-bf17-16b7db5bcdf4

Primary guidance reviewed: Google SEO Starter Guide, title links, image-search best practices and AI-search optimization guidance. Links and evidence are in the saved report.
