# Monetization setup (Phase 6/9)

Advertising and analytics ship **disabled**. Nothing loads and privacy copy stays accurate until the steps below are completed.

## Ad slots

- `src/components/AdSlot.astro` renders either a reserved placeholder or an AdSense unit when `PUBLIC_ADSENSE_CLIENT` (e.g. `ca-pub-…`) is set at build time. With the env var unset no script, cookie, or network request exists.
- Current placements: one responsive banner on the homepage below the hero, one on calculator pages below the workbench. `.ad-slot` reserves `min-height: 80px` so enabling ads does not cause layout shift.
- Keep slots out of input/result panels. Never label them as controls or encourage clicks. Keep homepage density at one banner.

## Enabling ads

1. Confirm publisher account and supply the real client ID via build env (`PUBLIC_ADSENSE_CLIENT=ca-pub-… npm run build`). Never commit the ID and never invent `ads.txt` lines — publish only the record the ad network gives you.
2. Wire a consent flow (CMP) that blocks `adsbygoogle` until consent, and update `src/pages/privacy.astro` to name the ad/analytics vendors and consent withdrawal path before shipping. Loading scripts without consent handling violates the spec (§16) and EU/UK rules.
3. Verify the site works with ads blocked or unavailable; the slot collapses to its reserved box.

## Analytics and feedback

- Analytics is not configured. If added, use a privacy-respecting page-view tool and never transmit calculator inputs, result values, or `#calc=` fragments (see `src/pages/privacy.astro`).
- Aggregate per-page views can be pasted into `automation/analytics-feedback.json` to feed `discover` (see `docs/AUTOMATION.md`).

## Remaining external prerequisites

- Real corrections/reporting channel in `src/pages/contact.astro` and operator review of privacy/terms.
- Cloudflare Pages account + domain zone setup and production Lighthouse run (deployment steps: `README.md`).
