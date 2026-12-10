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

## Step 2 — Engine registry + schema-conformant pages (Phase 2) — engine core DONE, design implementation deferred
- Engine schema (typed TS: CalculatorSpec, CalculatorInput, EngineResult, LayoutKind) + calculator registry with derived counts — DONE.
- Ohm's law engine functions (ohmsResistance/ohmsVoltage/ohmsCurrent) with zero-division + non-finite guards — DONE.
- Engine unit tests (tests/engine.test.ts) — DONE.
- Category registry (9 categories + categoryById lookup) + electrical listing page (src/pages/calculators/electrical.astro) — DONE.
- Approved homepage design (search hero, benefits, reserved ad slot) — TODO (Pagefind not installed; /search links removed).
- Layout components (layout-a/layout-b), shared UI components, ad placeholders — TODO (deferred).
- Visual consistency verification in both themes (mockups are visual reference only — never publish mock counts) — TODO (deferred).

## Step 3 — Calculator engine (Phase 3)
- Implement calculator specification schema (JSON/typed TS).
- Implement unit conversions.
- Implement mathematical function registry (Math.js where needed).
- Implement validation.
- Implement result formatting.
- Implement diagrams (SVG) and chart interfaces (KaTeX for notation).
- Implement shareable calculations.
- Implement favorites and local preferences (LocalStorage).

## Step 4 — Pilot calculators (Phase 4)
Implement and thoroughly verify:
1. Ohm's Law
2. Voltage Divider
3. RC Low-Pass Filter
4. Battery Runtime
5. Free-Space Path Loss

Use these to validate architecture before scaling.

## Step 5 — Catalog expansion (Phase 5)
- Expand toward the initial ~100-calculator catalog (target, not published count).
- Generate calculators in manageable batches; run all relevant tests after each batch.
- Resolve architectural weaknesses centrally, not per-page.

## Step 6 — SEO & monetization + QA (Phases 6 + 7)
- Metadata, sitemaps, canonical URLs, structured data.
- Advertising configuration + consent handling (ads must not obstruct inputs or cause layout shifts).
- Complete legal and trust pages (no fabricated addresses/credentials).
- QA: math tests, browser tests (Playwright), light/dark themes, mobile layouts, keyboard accessibility, broken links, duplicate metadata, console errors, build output, Lighthouse, screenshot comparison vs approved mockups.

## Step 7 — Expansion automation & production readiness (Phases 8 + 9)
- Local opportunity discovery, generation, validation, analytics feedback pipeline (never in production site).
- Document batch generation/validation process.
- Static deployment config (Cloudflare Pages), CI workflows, deployment/domain/ad setup docs.
- Do not claim public deployment until it is actually completed and verified.
