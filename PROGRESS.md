# PROGRESS.md — Free Engineering Tools

Persistent development plan and progress tracker. Update before each session ends.

## Status legend
- `DONE` — implemented, tested, committed.
- `IN PROGRESS` — started, not yet complete.
- `TODO` — not started.
- `BLOCKED` — needs external input (credentials, verification, accounts).

## Step 1 — Website foundation & design system (Phase 1) — IN PROGRESS
- [ ] PROGRESS.md written — DONE (this file).
- [ ] Initialize Astro project (package.json, tsconfig.json, astro.config.mjs) — IN PROGRESS.
- [ ] Establish directory structure (src/, tests/, automation/, scripts/, docs/, .github/).
- [ ] Integrate branding assets (copy assets/brand + assets/icons into src/assets/).
- [ ] Implement theme tokens from tokens.json + theme.css (light + dark).
- [ ] Implement shared navigation and footer.
- [ ] Implement responsive layouts (8px rhythm, 12px cards, 44px targets, no horizontal scroll).
- [ ] Configure Vitest for math unit tests.
- [ ] Commit initial scaffolding.

## Step 2 — Approved design implementation (Phase 2) — TODO
- Homepage ("Engineering made simpler." + search hero + blueprint; benefits; reserved ad slot).
- Category pages.
- Pagefind static client-side search.
- Both calculator layouts (simple + advanced).
- Shared UI components.
- Advertisement placeholders.
- Visual consistency verification in both themes.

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