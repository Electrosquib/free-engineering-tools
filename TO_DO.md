# TO_DO.md — Free Engineering Tools

Seven execution steps mapped from PROJECT_SPEC.md §22 (9 phases). Each step is a bounded, testable batch.

## Step 1 — Website foundation & design system (Phase 1) — DONE (commit 6377657)
- Initialize Astro static project + TypeScript strict config.
- Establish directory structure (src/, automation/, tests/, scripts/, docs/, .github/).
- Integrate branding assets (logos, favicon, hero blueprint, icons) from `assets/`.
- Implement theme tokens from authoritative `assets/design/tokens.json` and `theme.css` (light + dark).
- Implement shared navigation and footer.
- Implement responsive layouts (no horizontal scroll, 8px rhythm, 44px targets, 12px cards).
- Configure testing (Vitest) and build tooling.

## Step 2 — Engine registry + schema-conformant pages (Phase 2) — local release implemented
- Engine schema (typed TS: CalculatorSpec, CalculatorInput, EngineResult, LayoutKind) + calculator registry with derived counts — DONE.
- Ohm's law engine functions (ohmsResistance/ohmsVoltage/ohmsCurrent) with zero-division + non-finite guards — DONE.
- Engine unit tests (tests/engine.test.ts) — DONE.
- Category registry (9 categories + categoryById lookup) + electrical listing page (src/pages/calculators/electrical.astro) — DONE.
- Homepage search hero, benefits, reserved ad slot, and discipline cards — implemented. The directory filters the current registry in the browser; Pagefind remains deferred.
- Simple workbench implemented for the Ohm’s Law preview. Reusable advanced layout remains deferred.
- Local design QA completed in Chromium at desktop, tablet, and mobile widths in both themes. Production verification and deployment remain pending.

## Step 3 — Calculator engine (Phase 3)
- Implement calculator specification schema (JSON/typed TS).
- Implement unit conversions.
- Implement mathematical function registry (Math.js where needed).
- Implement validation.
- Implement result formatting.
- Implement diagrams (SVG) and chart interfaces (KaTeX for notation).
- Implement shareable calculations.
- Implement favorites and local preferences (LocalStorage).

## Step 4 — Pilot calculators (Phase 4) — implemented and tested locally
Five published registry entries in the local build:
1. Ohm's Law
2. Voltage Divider
3. RC Low-Pass Filter
4. Battery Runtime
5. Free-Space Path Loss

Formula references, assumptions, and examples are included. Future calculators must meet the same reference and testing gates.

## Step 5 — Catalog expansion (Phase 5) — complete locally
- The registry contains 100 calculators, including the five pilots. Redundant concepts share pages; additional math, civil, and materials tools fill out the catalog. Radar range, radar resolution, and FMCW beat frequency are excluded.
- Before adding safety-critical tools, get independent technical review; do not publish code-compliance or installation sizing estimates as verified designs.

## Step 6 — SEO & monetization + QA (Phases 6 + 7)
- Local SEO metadata, robots/sitemap, trust pages, and Playwright regression suite implemented.
- Before going public, establish a corrections channel, review operator/host disclosures, and measure production Lighthouse.
- Advertising and analytics remain off pending publisher configuration and consent decisions.

## Step 7 — Expansion automation & production readiness (Phases 8 + 9) — automation DONE locally, production pending
- `automation/pipeline.mjs` implements discover → generate → validate against `automation/seeds.json` and optional `automation/analytics-feedback.json`; `docs/AUTOMATION.md` documents the batch process and independence rule for expected values.
- First validated draft queued: `automation/drafts/axial-stress.json` (ready, not yet implemented in `src/engine/catalog/materials.ts`).
- `docs/MONETIZATION.md` documents ad configuration (`PUBLIC_ADSENSE_CLIENT` build env gates `AdSlot.astro`; slots reserved on homepage + calculator pages, disabled by default) and consent/analytics prerequisites.
- CI verifies and archives the built site. README documents Cloudflare Pages Direct Upload. No deployment, domain changes, or hosted CI run performed.
- Do not claim public deployment until actually completed and verified.

## Step 8 — SEO, answer-engine optimization & ad inventory — done locally (2026-12-15)
- Metadata, OG/Twitter, generated social cards, JSON-LD `@graph` (WebApplication, FAQPage, ItemList, CollectionPage, BreadcrumbList), llms.txt + llms-full.txt, robots AI allows, sitemap lastmod — done; see docs/SEO.md.
- Tool FAQ sections, category intros, reviewed date — done.
- Ad slots: 5 placements with reserved heights and gated loader — done; publisher ID, numeric ad units, and CMP consent remain.
- Remaining: production deploy, real AdSense account + consent flow, Lighthouse on production.

## Step 9 — Per-calculator depth & side ad rails — done locally (2026-12-15)
- Sources labelled + linked on all 100 tools, citation in schema — done.
- Origin story + How it works + variable glossary per calculator — done (`src/engine/content/`).
- Formulas as real math via build-time KaTeX MathML (no client JS) — done (`src/engine/tex.ts`, `Formula.astro`).
- Left/right 160×600 ad rails, desktop-only ≥1860px, ads-enabled builds only — done.

## Step 11 — Visibility batch — done (2026-12-16)
- Six new calculators (axial-stress, trapezoid-area, wire-size-awg, battery-c-rate, wheatstone-bridge, cantilever-deflection) with content, MathML and tests — done.
- IndexNow key + `npm run indexnow`; Cloudflare Web Analytics beacon gated on `PUBLIC_CF_ANALYTICS_TOKEN`; privacy disclosure — done.
- Remaining: owner pastes Cloudflare Web Analytics token into `.env`; owner publishes Google consent message in AdSense; outreach posts from `docs/LAUNCH.md`.

## Step 12 — 200 more calculators (306 total) — built and gated (2026-12-16)
- Data-row factory `src/engine/catalog/expr.ts` + 9 expansion domain files (`src/engine/catalog/expansion/`), plain-text→LaTeX parser `src/engine/plain-tex.ts`, refs pool `src/engine/catalog/refs.ts`.
- 200 new tools across conversions (28), math (39), electrical (26), electronics (24), RF (14), energy (15), mechanical (33), civil (11), materials (10); 323-page build; 229 unit tests; 319 Playwright pass; deployed 2e1f7b42; IndexNow 322 URLs submitted — DONE.
