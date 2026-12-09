# AGENTS.md — Free Engineering Tools

Persistent project knowledge. Read before any work session.

## Mission
Production-quality static engineering calculator site, **freeengineeringtools.com**, maximising long-term ad revenue via organic search. Extremely low operating cost, high accuracy, professional design, minimal human involvement.

## Non-negotiable constraints (§2)
- Entirely static, frontend-only. No backend, database, serverless, auth, runtime LLM, or paid API.
- All calculations execute in the visitor's browser; reference data in static files.
- Preferences/favorites/history stored locally (LocalStorage).
- Every calculator has its own pre-rendered, indexable HTML page.
- Deployable to any standard static host; target Cloudflare Pages.
- No unnecessary architectural complexity.

## Stack (§3)
- Astro static output, TypeScript strict.
- CSS custom properties for all semantic colors (authoritative tokens from `assets/design/tokens.json` + `theme.css`). Tailwind noted in spec, but plain CSS custom properties are the lightweight equivalent already supplied by the asset pack — do not add Tailwind unless a demonstrable need arises.
- Native JS for interactive islands (no full SPA).
- Math.js for advanced math; KaTeX for notation; SVG for diagrams; Plotly.js or lighter alternative for advanced graphs (load only when needed).
- Pagefind for static client-side search.
- JSON/typed TS for calculator specs.
- Vitest (math unit tests), Playwright (browser tests), GitHub Actions CI, Cloudflare Pages deploy.

## Design (§5, §6)
- Brand: Free Engineering Tools (FET), domain freeengineeringtools.com, tagline "Engineering made simpler."
- Light theme tokens: bg #F8FAFC, surface #FFFFFF, alt #EFF6FF, text #0F172A, muted #475569, primary #1D4ED8, button #2563EB, border #CBD5E1, success #166534, warning #92400E, error #B91C1C.
- Dark theme tokens: bg #0B1220, surface #162335, alt #1E293B, text #F8FAFC, muted #B6C5D8, primary #60A5FA, button #60A5FA, button-text #0B1220, border #475569, success #86EFAC, warning #FCD34D, error #FCA5A5.
- WCAG 2.2 AA: ≥4.5:1 text, ≥3:1 UI boundaries. No yellow text on white. Blue dominant in both themes.
- 8px spacing rhythm, 12px cards, 44px touch targets, no horizontal scroll.
- System theme + persistent manual override applied before paint.
- Responsive: 4-col cards desktop, 2 tablet, 1 narrow.

## Assets (§4)
- Use supplied assets (`assets/brand/`, `assets/icons/`, `assets/design/`, `assets/references/`) rather than recreating.
- Mockups are visual references only — never publish inaccurate math, fictional calculator counts, or nonexistent functionality (RC example: 1 kHz/1 kΩ/100 nF ≈ −1.445 dB, not −3.01 dB).
- Inline icon SVGs inherit `currentColor`. Fonts: Inter/JetBrains Mono only from official open-license distributions; otherwise system sans/monospace; fonts not bundled.

## Homepage (§7)
- Headline "Engineering made simpler." with search hero + blueprint.
- Benefits: Free to use, No sign-up, Instant results.
- Reserved banner ad slot only (ads must not obstruct inputs or cause layout shifts).

## Publishing rules (§20, §23, §24)
- Do not hardcode calculator counts; 100 validated calculators is a target, not a published count.
- Do not publish placeholder pages, fake functionality, or fabricated references/analytics.
- Do not invent business addresses, legal identities, emails, certifications, or credentials; use documented config placeholders.
- Do not conceal failing tests.
- Disclaimer is not a substitute for mathematical accuracy.
- Do not transmit calculator input values to analytics providers.
- Safety-critical designs require professional verification; state this clearly.

## Workflow (§22)
- Persistent docs: AGENTS.md (this file), development plan + progress tracker (PROGRESS.md), TO_DO.md.
- Execute in phases; small coherent batches; incremental testable changes.
- Reuse existing components; avoid unnecessary rewrites.
- Request human intervention only when genuinely required (credentials, external accounts, independent engineering verification).
- Update persistent docs before context runs out.
