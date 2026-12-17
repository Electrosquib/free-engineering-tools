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

## Step 2 — Engine registry + schema-conformant pages (Phase 2) — local release implemented
- [x] Engine schema (CalculatorSpec, CalculatorInput, EngineResult, LayoutKind) — DONE.
- [x] Calculator registry with derived counts (published/verified/pending), no hardcoded counts (§20) — DONE.
- [x] Ohm's law engine functions (ohmsResistance, ohmsVoltage, ohmsCurrent) with zero-division + non-finite guards — DONE.
- [x] Engine tests (tests/engine.test.ts) — DONE, 9 tests pass.
- [x] Category registry (9 categories + categoryById lookup) — DONE.
- [x] Electrical listing page (src/pages/calculators/electrical.astro) — DONE.
- [x] Layout/nav fixes (main.astro stylesheet link + nav links) — DONE.
- Implemented mockup-based homepage, searchable static calculator directory, shared brand navigation and theme switching, and an Ohm’s Law preview with a live circuit and results. Pagefind and the advanced layout remain deferred.
- Verified all 12 routes in Chromium at 320, 768, and 1440 px in both themes; checked internal links, key text/control contrast, directory search, theme persistence, and the Ohm’s Law flows. Typecheck, all 40 unit tests, and static build passed. Local only; no deploy.

## Step 3 — Calculator engine (Phase 3) — engine core DONE
- [x] Calculator spec schema (JSON/typed TS) — DONE (`src/engine/schema.ts`).
- [x] Unit conversions — DONE (`src/engine/units.ts`: factor + offset, temperature-aware, EngineResult-returning).
- [x] Math function registry (Math.js) — DONE (`src/engine/math.ts`: `evaluate` + `allFinite`, mathjs compile, no eval()).
- [x] Engine tests for units + math — DONE (27 tests pass: engine 15, math 10, theme 2).
- [x] Validation module — DONE (`src/engine/validate.ts`: `validateInput`/`validateValues`, min/max/required rules, first-error reporting; 12 tests).
- Implemented shared numeric formatting, unit selectors on four calculators, SVG circuit and RC response plot, URL-fragment sharing, and browser-local favorites. KaTeX typesetting and optional history remain deferred.

## Step 4 — Pilot calculators (Phase 4) — implemented and tested locally
- Ohm's Law.
- Voltage Divider.
- RC Low-Pass Filter.
- Battery Runtime.
- Free-Space Path Loss.

## Step 5 — Catalog expansion (Phase 5) — local catalog complete
- Expanded from 5 to 100 tools across all nine disciplines. The catalog registry generates tool pages, category links, directory entries, counts, and sitemap links.
- New calculators share validation, unit normalization, print, share links, and favorites. Each has formulas, assumptions, a worked example, and a reference.
- Consolidated overlapping formulas where appropriate. Radar range, radar resolution, and FMCW beat frequency were not included. No safety-critical installation, load-rating, or compliance approval is implied.

## Step 6 — SEO & monetization + QA (Phases 6 + 7) — local release gates passed
- Implemented canonical URLs, page descriptions, robots.txt, sitemap, breadcrumbs/structured data, trust pages, and a custom 404.
- Verified 50 unit tests, 16 Playwright tests, TypeScript, and static output.
- Before launch: establish a real corrections channel, review the trust copy with the actual operator and host, and run production Lighthouse. Ads and analytics are disabled; publisher setup and consent remain pending.

## Step 7 — Expansion automation & production readiness (Phases 8 + 9) — automation and docs done locally; deployment pending
- `automation/pipeline.mjs` (discover/generate/validate/status) with `automation/seeds.json` and optional `automation/analytics-feedback.json`; documented in `docs/AUTOMATION.md`. Never imported by the site.
- First validated draft: `automation/drafts/axial-stress.json` (status ready) — implementation into the catalog still open.
- `docs/MONETIZATION.md` covers ad env gating (`AdSlot.astro`, `PUBLIC_ADSENSE_CLIENT`), consent rules, and analytics privacy limits. Ads/analytics remain off.
- CI verifies and archives the built site. README documents Cloudflare Pages Direct Upload. No deployment, domain changes, or hosted CI run performed.
- Do not claim public deployment until actually completed and verified.

## Step 8 — SEO, answer-engine optimization & ad inventory — local complete (2026-12-15)
- Metadata: title budget helper (`seoTitle`, all 117 titles ≤ 60), description band (`metaDescription`, 70–160), robots `index,follow,max-image-preview:large`, theme-color/color-scheme, canonical, full Open Graph + Twitter `summary_large_image`, generated 1200×630 OG images (`scripts/generate-og.ts` → 10 PNGs in `public/assets/og/`, tool pages reuse their category card).
- Structured data: single JSON-LD `@graph` on every page — Organization, WebSite, WebPage/AboutPage/ContactPage/CollectionPage, BreadcrumbList (109), WebApplication + FAQPage (100 tools), ItemList (9 categories); `dateModified` from `LAST_REVIEWED`.
- AEO/GEO content: visible 3-question FAQ per tool page (`toolFaq` + `toolDetails`), category intros (9), "Last reviewed" byline; tool page word count median 336 → 475. Temperature converter formulas replaced with readable forms.
- Answer-engine files: `/llms.txt`, `/llms-full.txt`, robots.txt explicit allows for 15 AI/search agents + llms pointer, sitemap `<lastmod>`.
- Ads: `AdSlot` variants (`banner` 100px, `inline` 110/250px), single `adsbygoogle.js` loader gated on `PUBLIC_ADSENSE_CLIENT` (trust pages + 404 excluded), placements — home 1, directory 1 (mid-list), category 1 (footer), tool 2 (below formulas, after FAQ); documented in `docs/MONETIZATION.md`; `docs/SEO.md` added.
- Perf: `public/_headers` (security headers, immutable `/_astro/*`). Measured locally: home 13 KB / 4 requests, tool page 79 KB raw (25 KB gz JS + 3 KB gz CSS + 5 KB gz HTML), CLS 0, no horizontal overflow at 360 px.
- Gates: tsc clean, 208 unit tests (new `tests/seo.test.ts`), 113 Playwright tests (new SEO/FAQ test), 118-page build; ad env on/off verified by grep on emitted HTML; JSON-LD `@id` refs resolve on all 117 sitemap pages.
- Remaining: deploy (hosting + domain), real AdSense publisher ID + CMP consent, page-level Lighthouse on production, revisit `LAST_REVIEWED` after review.

## Step 9 — Per-calculator depth: sources, origin stories, how-it-works, real math, side rails — local complete (2026-12-15)
- Every published tool now renders a **Source:** link (reference title → URL, `rel=noopener noreferrer`) in "Assumptions & source"; the same URL goes into `WebApplication.citation`; ohms-law gained a spec-level reference so all 100 tools carry one (`tests/content.test.ts`).
- New `src/engine/content/*` (7 files, 100 entries): per-tool **How it works** paragraph (≤ 41 words) + variable glossary bullets + **Origin** story (22–44 words) rendered as a two-panel row on every tool page. Median words per tool page 474 → ~560.
- Formulas render as native MathML: build-time KaTeX (`output: 'mathml'`) through `Formula.astro`; `src/engine/tex.ts` maps all 149 plain formula strings + generated converter ratios to LaTeX. No client JS, no web fonts, no KaTeX CSS (`tests/tex.test.ts` validates all 201 displayed formulas).
- Converter pages now show readable ratio chips (`1 m = 1000 mm`, `Base unit: m`) instead of raw factor divisions; temperature uses the textbook equations.
- Ads: fixed 160×600 side rails (`rail-left`, `rail-right`) rendered only when `PUBLIC_ADSENSE_CLIENT` is set, shown at ≥1860px outside the 1440px column (no content reflow, no placeholder in the default build); trust pages and 404 stay ad-free.
- Gates: tsc clean, 212 unit tests (new `content`, `tex`), 114 Playwright tests (site test now checks how/origin/math/source link), 118-page build; ads on/off verified by grep; JSON-LD still resolves; visual check of math in dark mode + 360px overflow check.
- Remaining: production deploy, real AdSense publisher ID + unit IDs + CMP consent, Lighthouse on production, periodic review of origin facts.

## Step 10 — Production deploy (Cloudflare Pages) — deployed, custom domain pending (2026-12-15)
- Pages project `free-engineering-tools` created (account 64cb2c4a968a991ff04e58120376b18d, wrangler OAuth as electrosquib@gmail.com) and `dist/` uploaded with `npx wrangler pages deploy dist --project-name=free-engineering-tools --branch=main`.
- Live: https://free-engineering-tools.pages.dev (deployment 483e69e0). Verified: home 200, unknown URL 404, robots.txt / sitemap.xml / llms.txt 200, security headers from `_headers`, `_astro/*` served `max-age=31536000, immutable`.
- Custom domain live: zone `freeengineeringtools.com` active on Cloudflare (NS keira/miles.ns.cloudflare.com after Namecheap switch), `freeengineeringtools.com` + `www.freeengineeringtools.com` attached to the Pages project via API; apex cert issued (Let's Encrypt, valid to 2027-03-16).
- Live verification 2026-12-16: https apex 200, http apex 301, calculator pages 200 with canonical on the apex domain, unknown URL returns custom 404 with noindex, robots.txt/sitemap.xml/llms.txt 200 and pointing at the apex domain. `www` → apex via Cloudflare Redirect Rule `www to apex` (Single Redirect template, wildcard `https://www.*` → `https://${1}`, 301): verified 2026-12-16 from outside — `/` and `/calculators/ohms-law/?a=1` both 301 to the apex with path + query preserved; `http://www` hops to `https://www` then apex.
- Remaining: zone active → attach custom domain + confirm HTTPS/redirects; then AdSense publisher ID + CMP + privacy copy + ads.txt when the owner applies.

## Step 11 — Visibility batch: six new calculators, IndexNow, analytics hook, launch kit (2026-12-16)
- Catalog 100 -> 106 tools: `axial-stress` (materials, from the queued draft), `trapezoid-area` (civil), `wire-size-awg` (electrical), `battery-c-rate` (energy), `wheatstone-bridge` (electronics), `cantilever-deflection` (mechanical). Each has fields/units, solve with range guards, worked example, assumptions, a live source reference (all URLs checked 200), per-tool content (how / vars / origin), and LaTeX MathML mapping. `automation/drafts/axial-stress.json` marked `implemented`.
- Tests: new `tests/catalog-expansion.test.ts` (7 cases: signs, bounds, fractional gauge rejection, hand-calculated cantilever value); energy/electronics slug-count asserts updated 15 / 19. Gates: tsc clean, 224 vitest pass, 123-page build, 122 sitemap URLs, 0 broken internal links, new pages 522-719 words with MathML + FAQ + JSON-LD.
- Analytics: `src/engine/analytics.ts` + beacon in `main.astro`, gated on `PUBLIC_CF_ANALYTICS_TOKEN` (32-hex; documented in gitignored `.env`). Verified both states from emitted HTML: dummy token -> beacon on 122/123 pages (404 excluded), default build -> 0 hits. Privacy page now discloses Cloudflare Web Analytics (cookieless). Creating the RUM site via API returned 403 — wrangler's OAuth token lacks Web Analytics permission, so the owner pastes the token from the Cloudflare dashboard.
- IndexNow: key file `public/<key>.txt` (live 200) + `scripts/indexnow.mjs` (`npm run indexnow`) submitted all 122 URLs -> 202/200. Launch/backlink kit in `docs/LAUNCH.md` (Show HN, Reddit, EEVblog, AlternativeTo, awesome-list PR text).
- `LAST_REVIEWED` -> 2026-12-16 (sitemap lastmod + schema dateModified). Deployed (e6c5744a) and live-verified: 6 new pages 200, sitemap 122 locs, privacy copy live, key file live.
- Browser tests: 119/119 Playwright pass. `playwright.config.ts` webServer now blanks the ad/analytics env vars: with the live AdSense loader in `.env` the AdSense script throws a page error in headless Chromium (pre-existing, unrelated to this batch); tests run the default ad-free build, ads on/off stays grep-verified. Redeployed fd849a7d, live: ads loader 1 on home, beacon 0 until token.
- Backlinks: public source repo github.com/Electrosquib/free-engineering-tools (pushed, .env absent); PR xxczaki/awesome-calculators#252 open (Web section, clean/mergeable).
- Remaining: paste Cloudflare Web Analytics token -> rebuild + deploy; publish AdSense consent message; run the outreach posts.

## Step 12 — Scale to 306 calculators: expression-driven catalog expansion (2026-12-16)
- 200 new calculators built from compact data rows (`src/engine/catalog/expansion/*.ts`) turned into full `CatalogTool`s by `src/engine/catalog/expr.ts` (`rowFor`, `f`, `xt`): fields/units/bounds, mathjs-expression outputs over inputs a–e, optional domain guards, worked example computed from the unit-scaled defaults. Editorial content (how / origin / vars) comes from the same rows, so no separate content module was needed.
- Breakdown (200): conversions 28 (mass, time, force, torque, angle, acceleration, density, charge, voltage, current, resistance, capacitance, inductance, flux, flux density, equivalent/absorbed dose, illuminance, dynamic/kinematic viscosity, data size, volumetric & mass flow, thermal conductivity, specific heat, angular velocity, fuel economy, magnetic field strength), math 39 (geometry, statistics, finance, kinematics, linear algebra basics), electrical 26 (AC power, PF correction, machines, electrostatics, reactances, RLC), electronics 24 (decibels, filters, op-amp limits, converters, thermal), RF 14 (EIRP, gain, Friis, skin depth, VSWR, cable, aperture), energy 15 (wind, hydro, pumps, heat pump, EV, standby, boil time, bill), mechanical 33 (stress, beams, sections, inertia, friction, fluids, drag, pumps, orifices), civil 11 (concrete, paint, tile, asphalt, lumber, roof, excavation, tanks, stairs, drywall), materials 10 (modulus, Poisson, Fourier conduction, R-value, convection, calorimetry, bulk modulus, moisture, thermal stress).
- New-formula rendering: `src/engine/plain-tex.ts` — a restricted recursive-descent parser turning plain formula text (Greek letters, √, ×, ², ³, superscripts/subscripts, log10/ln/sin…, fractions) into KaTeX-ready LaTeX; used only when `TEX` has no exact entry. Existing exact entries unchanged.
- References: 190+ new source links, all Wikipedia articles verified against the MediaWiki API + curl (plus the reused textbook/datasheet pool in `src/engine/catalog/refs.ts`, each checked 200).
- Gates: tsc clean; 229 vitest (new `tests/catalog-expansion-rows.test.ts`: row invariants, unit scaling, 10 hand-checked values, 7 domain-guard rejections); 323-page build; 322 sitemap URLs; 0 broken internal links; every formula renders as valid MathML; every meta description 70–160 chars.
- Fixes found by the gates: factory now scales example defaults through the unit factor (was exposing raw mA/kΩ/µF/nF values); guard conditions evaluate comparisons as booleans (mathjs returns booleans, which the numeric evaluator rejected); plain-tex handles Greek adjacency (ΔV), ½, implicit function/group adjacency, and rejects unknown text as before.
- Browser suite: 319/319 Playwright pass (catalog.browser.ts now iterates all 306 tools). Two pilot/actions selectors anchored with /^name/i after the new “Capacitive Voltage Divider” title made the old unanchored regex ambiguous.
- Deployed 2e1f7b42; live: home 200, 7 sampled new pages 200, sitemap 322 locs, llms.txt 319 entries, IndexNow accepted 322 URLs (200).
- Remaining: nothing for this batch; watch indexing of the 200 new URLs in Search Console.

## Session log
- 2026-12-09: Repo inspected (git on master, no commits). Assets confirmed (4 brand SVGs, 14 icons, 7 reference PNGs). Tokens/theme.css verified authoritative (light border #CBD5E1, dark button-text #0B1220). TO_DO.md + AGENTS.md written. PROGRESS.md written. Step 1 foundation initialization beginning.
- 2026-12-09: Step 1 gates passed (vitest 2/2, tsc clean, astro build). Commit 6377657 (68 files). Step 1 DONE. Step 2 in progress.
- 2026-12-10: Step 2 engine core implemented: engine schema + registry (derived counts, ohms-law spec, testCases), ohms functions (ohmsResistance/ohmsVoltage/ohmsCurrent) with guards, engine tests (9 pass), category registry (9 categories + categoryById), electrical listing page, layout/nav fixes. Gates pass (vitest 11/11, lint, build). Design implementation items (Pagefind, layout-a/layout-b, shared UI, ad placeholders) deferred to later step. Commit 63a86ab.
- 2026-12-14: Step 3 engine core finished. Fixed 4 breakages in the in-flight WIP: (1) `units.ts` had a syntax error (`mill volt` unquoted key) that broke tsc and all tests; (2) `units.ts` API did not match the test contract — rewrote `toSiBase`/`toSiBaseWithOffset`/`fromSiBase` to take an `InputUnit` and return `EngineResult`, temperature offset handled as `value*factor - offset` in and `(si + offset)/factor` out; (3) `math.ts` was untracked dead code duplicating the conversion functions — rewrote as a real mathjs registry (`evaluate`, `allFinite`, `SAFE_FUNCTIONS`, no eval()); (4) `main.astro` linked `/styles/global.css` which was never emitted (no `public/`), and the layout had no `<slot />`, so page content was silently dropped from the build. Switched to a bundled CSS import, added `<slot />`, and wired both `index.astro` and `electrical.astro` to `MainLayout` (removing their duplicate hand-rolled `<html>`/`<main>`). Added `tests/math.test.ts` (10 tests). Gates: tsc clean, vitest 27/27, astro build 2 pages; verified layout, theme tokens and page content all present in `dist/`.
- 2026-12-14: Step 3 validation module added: `src/engine/validate.ts` with per-input min/max/required rules and `validateValues` returning either all values or the first error reason. Wired into nothing yet — Step 4 calculators consume it. Gates: tsc clean, vitest 39/39 (engine 15, math 10, validate 12, theme 2).
- 2026-12-15: Built and validated the five-calculator local release; added live directory search, RC plot, share links, favorites, release metadata/trust pages, and regression coverage. Catalog expansion, hosting, and monetization remain open.
- 2026-12-15: Phase 8/9 local work. Added `automation/pipeline.mjs` (discover/generate/validate/status, reads seeds + optional analytics feedback, scrapes published slugs from src) with `automation/seeds.json`, `automation/analytics-feedback.json`, and one validated draft (`automation/drafts/axial-stress.json`). Added `AdSlot.astro` (AdSense unit only when `PUBLIC_ADSENSE_CLIENT` is set; otherwise reserved 80px placeholder) on homepage + calculator pages, `docs/AUTOMATION.md`, `docs/MONETIZATION.md`. Gates: tsc clean, 204 unit tests, 118-page build, 112 Playwright tests, pipeline validate exit 0 (and exit 1 on a deliberately empty fixture). Remaining: implement axial-stress and further batches, publisher config + consent, hosting account/domain, public deploy.
- 2026-12-15: Step 8 SEO/AEO + ad inventory. Added seo helpers (`src/engine/seo.ts`), tool details helper, layout `@graph` schema, FAQ blocks, category intros, OG cards, llms.txt/llms-full.txt, robots AI allows, sitemap lastmod, AdSlot variants + loader gating + 5 placement types, `_headers`, docs/SEO.md, tests. Gates: tsc clean, 208 vitest, 113 Playwright, build 118 pages; ads on/off verified.
- 2026-12-15: Step 9 content depth + math typesetting + side ad rails. Added 100-entry editorial content module (how/vars/origin), KaTeX MathML formula pipeline with tex map, readable converter ratio formulas, spec-level ohms reference + citation schema, side rail ad slots. Gates: tsc clean, 212 vitest, 114 Playwright, 118-page build; ads on/off grep-verified.
- 2026-12-15: Removed the contact page and all references (no reporting email by owner decision); trust nav, sitemap, llms.txt, methodology/disclaimer copy, README and MONETIZATION updated. Gates: tsc clean, 212 vitest, 6 site Playwright tests, 117-page build, 0 broken internal links.
- 2026-12-15: Step 10 production deploy. Created Pages project free-engineering-tools and deployed dist (153 files). Live checks passed on pages.dev. Custom domain waits on Cloudflare zone creation + Namecheap NS change (owner dashboard actions).
- 2026-12-16: Domain went live on Cloudflare Pages: https://freeengineeringtools.com verified end to end (apex 200 + valid cert, custom 404, robots/sitemap/llms on apex, 117 pages). Remaining: www→apex 301 redirect rule, Search Console submission, ads (publisher ID + CMP).
- 2026-12-16: Search Console: domain verified by DNS TXT (`google-site-verification` on apex), sitemap `https://freeengineeringtools.com/sitemap.xml` submitted — status Success, 116 pages discovered, last read same day.
- 2026-12-16: AdSense wiring by owner's publisher ID `ca-pub-2880902271924469` (kept in gitignored `.env`): `public/ads.txt` published (`google.com, pub-2880902271924469, DIRECT, f08c47fec0942fa0`), privacy page rewritten to disclose Google AdSense ads/cookies/consent + Cloudflare hosting, `adUnit()` added to `ads.ts` so `<ins>` renders only with a numeric unit id (`PUBLIC_AD_UNIT` / `PUBLIC_AD_UNIT_MAP`), placeholders otherwise; loader script on all ad-bearing pages (1 per page: home 1, tool 2 units, directory 1, category 1; privacy/404 0), rails on. Built, deployed (3fca47f9), live-verified ads.txt 200 + loader client param + privacy copy. Pending from owner: AdSense verify/request review, one numeric display ad-unit id, publish Google consent message.
- 2026-12-16: Numeric ad unit `9180142869` (`Main`, responsive) set via `PUBLIC_AD_UNIT` in `.env`; rebuilt + deployed (df156a39). Live check: every `<ins class="adsbygoogle">` carries `data-ad-slot="9180142869"` and `data-ad-client="ca-pub-2880902271924469"`; unit counts incl. 2 side rails: home 3, tool pages 4, categories 3, directory 3, about/privacy/404 0 (placeholder text gone). AdSense status: ownership verified, review requested. Pending: publish Google consent message (Privacy & messaging → European regulations), then approval.
- 2026-12-16: Step 11 visibility batch: 6 new calculators (106 total, 123 pages), Cloudflare Web Analytics beacon gated on PUBLIC_CF_ANALYTICS_TOKEN, privacy copy, IndexNow key + script (122 URLs submitted), docs/LAUNCH.md, GitHub repo + awesome-calculators PR #252, deployed fd849a7d. Gates: tsc clean, 224 vitest, 123-page build, 119 Playwright.
- 2026-12-16: Step 12: 200 new calculators (306 total, 323 pages) via expression-row factory + plain-text→LaTeX parser; 190+ verified refs; gates tsc, 229 vitest, 323-page build, 0 broken links, 319 Playwright; deployed 2e1f7b42; IndexNow 322 URLs.
