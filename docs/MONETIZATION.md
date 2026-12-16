# Monetization setup (Phase 6/9)

Advertising and analytics ship **disabled**. Nothing loads and privacy copy stays accurate until the steps below are completed.

## Ad slots

- `src/components/AdSlot.astro` renders a reserved placeholder by default. When `PUBLIC_ADSENSE_CLIENT` is set (local `.env`, gitignored; value `ca-pub-2880902271924469`) the layout loads `adsbygoogle.js`, and a slot renders a real `<ins>` only when a numeric ad-unit id exists — `PUBLIC_AD_UNIT` (one responsive unit reused for every placement) or `PUBLIC_AD_UNIT_MAP` (JSON placement→id overrides). Without a numeric id the slot stays a placeholder, so the loader can be live for AdSense review before units exist. `public/ads.txt` publishes the owner line `google.com, pub-2880902271924469, DIRECT, f08c47fec0942fa0`.
- When the client is set, the layout adds one `adsbygoogle.js` loader (with a `preconnect`) to every indexable page that carries a slot; trust pages and the 404 skip it.
- Slots reserve height in both states so enabling ads never shifts layout: `variant="banner"` reserves 100px, `variant="inline"` reserves 110px mobile / 250px desktop. Slots are hidden in print.

### Placements (content-first, never between inputs and results)

| Page | Placement name | Where | Count |
| --- | --- | --- | --- |
| Homepage | `home-banner` | between the discipline grid and the featured-calculator lists | 1 |
| Directory `/calculators/` | `directory-banner` | mid-list, after the 12th tool row | 1 |
| Category page `/calculators/<discipline>/` | `category-footer` | after the tool list | 1 |
| Calculator page `/calculators/<slug>/` | `tool-banner` | below the calculator and its formula/assumption panels, above the FAQ | 1 |
| Calculator page `/calculators/<slug>/` | `tool-footer` | after the FAQ, above the footer | 1 |
| Every ad-bearing page (desktop only) | `rail-left`, `rail-right` | fixed 160×600 side rails, rendered only when ads are enabled and shown at viewport ≥ 1860px, positioned outside the 1440px content column so content never reflows | 2 |
| Trust pages, 404 | — | no units and no loader | 0 |

- Rules kept: no unit inside an input/result panel or directly above the calculator; every unit stays below the primary task; homepage and directory density stays at one; never label a unit as a control or encourage clicks.
- Side rails reserve nothing in the default build (no dashed placeholder) and are fixed-position, so enabling them causes no layout shift; on screens narrower than 1860px they are simply not displayed.

## Enabling ads

1. Publisher ID is live: `PUBLIC_ADSENSE_CLIENT=ca-pub-2880902271924469` in the gitignored `.env`, `public/ads.txt` published, privacy page discloses Google AdSense + consent, loader on every ad-bearing page. Still needed: a numeric display ad-unit id (`PUBLIC_AD_UNIT`, or per-placement map), the published Google consent message in AdSense → Privacy & messaging (required for EEA/UK/Swiss traffic), and AdSense approval.
2. Wire a consent flow (CMP) that blocks `adsbygoogle` until consent, and update `src/pages/privacy.astro` to name the ad/analytics vendors and consent withdrawal path before shipping. Loading scripts without consent handling violates the spec (§16) and EU/UK rules.
3. Verify the site works with ads blocked or unavailable; the slot collapses to its reserved box.
4. Verify both env states from the emitted HTML: build with the client set and confirm `adsbygoogle` appears (home 1 unit, tool 2, directory 1, category 1, trust 0), then rebuild clean and confirm zero `adsbygoogle`/`googlesyndication` hits.

## Analytics and feedback

- Analytics is not configured. If added, use a privacy-respecting page-view tool and never transmit calculator inputs, result values, or `#calc=` fragments (see `src/pages/privacy.astro`).
- Aggregate per-page views can be pasted into `automation/analytics-feedback.json` to feed `discover` (see `docs/AUTOMATION.md`).

## Remaining external prerequisites

- Operator review of the privacy and terms pages against the actual host before ads go on (the contact page was removed; the site has no reporting channel).
- Cloudflare Pages account + domain zone setup and production Lighthouse run (deployment steps: `README.md`).
