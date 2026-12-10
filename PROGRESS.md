# PROGRESS.md — Free Engineering Tools

Persistent development plan and progress tracker. Update before each session ends.

## Status legend
- `DONE` — implemented, tested, committed.
- `IN PROGRESS` — started, not yet complete.
- `TODO` — not started.
- `BLOCKED` — needs external input (credentials, verification, accounts).

## Step 1 — Website foundation & design system (Phase 1) — DONE
- [x] PROGRESS.md written — DONE (this file).
- [x] Initialize Astro project (package.json, tsconfig.json, astro.config.mjs) — DONE.
- [x] Establish directory structure (src/, tests/, automation/, scripts/, docs/, .github/) — DONE.
- [x] Integrate branding assets (copy assets/brand + assets/icons into src/assets/) — DONE.
- [x] Implement theme tokens from tokens.json + theme.css (light + dark) — DONE.
- [x] Implement shared navigation and footer — DONE (layout main.astro header + footer + theme persistence).
- [x] Implement responsive layouts (8px rhythm, 12px cards, 44px targets, no horizontal scroll) — DONE (global.css tokens + card-grid).
- [x] Configure Vitest for math unit tests — DONE (2/2 tests pass).
- [x] Commit initial scaffolding — DONE (commit 6377657, 68 files).

## Step 2 — Engine registry + schema-conformant pages (Phase 2) — engine core DONE, design implementation deferred
- [x] Engine schema (CalculatorSpec, CalculatorInput, EngineResult, LayoutKind) — DONE.
- [x] Calculator registry with derived counts (published/verified/pending), no hardcoded counts (§20) — DONE.
- [x] Ohm's law engine functions (ohmsResistance, ohmsVoltage, ohmsCurrent) with zero-division + non-finite guards — DONE.
- [x] Engine tests (tests/engine.test.ts) — DONE, 9 tests pass.
- [x] Category registry (9 categories + categoryById lookup) — DONE.
- [x] Electrical listing page (src/pages/calculators/electrical.astro) — DONE.
- [x] Layout/nav fixes (main.astro stylesheet link + nav links) — DONE.
- TODO: Approved homepage design (search hero, benefits, reserved ad slot) — Pagefind not installed; /search links removed.
- TODO: Layout components (layout-a/layout-b), shared UI components (search hero, benefits, ad slot), ad placeholders — deferred.
- TODO: Visual consistency verification in both themes — deferred.

## Step 3 — Calculator engine (Phase 3) — TODO
- Calculator spec schema (JSON/typed TS).
- Unit conversions.
- Math function registry (Math.js).
- Validation.
- Result formatting.
- SVG diagrams + KaTeX notation.
- Shareable calculations.
- Favorites + local preferences (LocalStorage).

## Step 4 — Pilot calculators (Phase 4) — TODO
- Ohm's Law.
- Voltage Divider.
- RC Low-Pass Filter.
- Battery Runtime.
- Free-Space Path Loss.

## Step 5 — Catalog expansion (Phase 5) — TODO
- Expand toward ~100 validated calculators (target, not published count).
- Batch generation + tests after each batch.
- Central architectural fixes.

## Step 6 — SEO & monetization + QA (Phases 6 + 7) — TODO
- Metadata, sitemaps, canonical URLs, structured data.
- Ad config + consent (no input obstruction, no layout shifts).
- Legal/trust pages (no fabricated identities).
- QA: math tests, Playwright browser tests, light/dark themes, mobile layouts, keyboard accessibility, broken links, duplicate metadata, console errors, build output, Lighthouse, screenshot comparison vs approved mockups.

## Step 7 — Expansion automation & production readiness (Phases 8 + 9) — TODO
- Local opportunity discovery/generation/validation/analytics feedback pipeline (not in production site).
- Document batch generation/validation process.
- Static deployment config (Cloudflare Pages), CI workflows, deployment/domain/ad setup docs.
- Do not claim public deployment until actually completed and verified.

## Session log
- 2026-12-09: Repo inspected (git on master, no commits). Assets confirmed (4 brand SVGs, 14 icons, 7 reference PNGs). Tokens/theme.css verified authoritative (light border #CBD5E1, dark button-text #0B1220). TO_DO.md + AGENTS.md written. PROGRESS.md written. Step 1 foundation initialization beginning.
- 2026-12-09: Step 1 gates passed (vitest 2/2, tsc clean, astro build). Commit 6377657 (68 files). Step 1 DONE. Step 2 in progress.
- 2026-12-10: Step 2 engine core implemented: engine schema + registry (derived counts, ohms-law spec, testCases), ohms functions (ohmsResistance/ohmsVoltage/ohmsCurrent) with guards, engine tests (9 pass), category registry (9 categories + categoryById), electrical listing page, layout/nav fixes. Gates pass (vitest 11/11, lint, build). Design implementation items (Pagefind, layout-a/layout-b, shared UI, ad placeholders) deferred to later step. Commit pending.