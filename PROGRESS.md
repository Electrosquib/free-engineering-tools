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

## Step 3 — Calculator engine (Phase 3) — engine core DONE
- [x] Calculator spec schema (JSON/typed TS) — DONE (`src/engine/schema.ts`).
- [x] Unit conversions — DONE (`src/engine/units.ts`: factor + offset, temperature-aware, EngineResult-returning).
- [x] Math function registry (Math.js) — DONE (`src/engine/math.ts`: `evaluate` + `allFinite`, mathjs compile, no eval()).
- [x] Engine tests for units + math — DONE (27 tests pass: engine 15, math 10, theme 2).
- [x] Validation module — DONE (`src/engine/validate.ts`: `validateInput`/`validateValues`, min/max/required rules, first-error reporting; 12 tests).
- TODO: Result formatting beyond `formatResult`.
- TODO: SVG diagrams + KaTeX notation.
- TODO: Shareable calculations.
- TODO: Favorites + local preferences (LocalStorage).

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
- 2026-12-10: Step 2 engine core implemented: engine schema + registry (derived counts, ohms-law spec, testCases), ohms functions (ohmsResistance/ohmsVoltage/ohmsCurrent) with guards, engine tests (9 pass), category registry (9 categories + categoryById), electrical listing page, layout/nav fixes. Gates pass (vitest 11/11, lint, build). Design implementation items (Pagefind, layout-a/layout-b, shared UI, ad placeholders) deferred to later step. Commit 63a86ab.
- 2026-12-14: Step 3 engine core finished. Fixed 4 breakages in the in-flight WIP: (1) `units.ts` had a syntax error (`mill volt` unquoted key) that broke tsc and all tests; (2) `units.ts` API did not match the test contract — rewrote `toSiBase`/`toSiBaseWithOffset`/`fromSiBase` to take an `InputUnit` and return `EngineResult`, temperature offset handled as `value*factor - offset` in and `(si + offset)/factor` out; (3) `math.ts` was untracked dead code duplicating the conversion functions — rewrote as a real mathjs registry (`evaluate`, `allFinite`, `SAFE_FUNCTIONS`, no eval()); (4) `main.astro` linked `/styles/global.css` which was never emitted (no `public/`), and the layout had no `<slot />`, so page content was silently dropped from the build. Switched to a bundled CSS import, added `<slot />`, and wired both `index.astro` and `electrical.astro` to `MainLayout` (removing their duplicate hand-rolled `<html>`/`<main>`). Added `tests/math.test.ts` (10 tests). Gates: tsc clean, vitest 27/27, astro build 2 pages; verified layout, theme tokens and page content all present in `dist/`.
- 2026-12-14: Step 3 validation module added: `src/engine/validate.ts` with per-input min/max/required rules and `validateValues` returning either all values or the first error reason. Wired into nothing yet — Step 4 calculators consume it. Gates: tsc clean, vitest 39/39 (engine 15, math 10, validate 12, theme 2).
