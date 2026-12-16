# SEO answer-engine setup

Everything here is generated from the calculator registry (`src/engine/index.ts`), so pages, sitemap, and `llms.txt` stay in sync when tools are added.

## What ships on every page

- `<title>` built by `seoTitle()` in `src/engine/seo.ts`, kept ≤ 60 characters (drops " Calculator" then the brand suffix before truncating).
- Meta description via `metaDescription()`: 70–160 characters, short descriptions get a factual "Free, instant, and runs entirely in your browser." tail.
- `robots` meta `index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1`; `noindex` for the 404 page.
- Open Graph (`og:*` incl. 1200×630 image), Twitter `summary_large_image`, `theme-color` for light/dark, canonical link derived from `astro.config.mjs` `site`.
- One JSON-LD `@graph` per page: `Organization`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `BreadcrumbList` on calculator/category pages, plus:
  - tool pages: `WebApplication` (free Offer, featureList of outputs) and `FAQPage`
  - category pages: `ItemList` of the category's calculators
- `dateModified` uses `LAST_REVIEWED`.

## Unique content added for answer engines (AEO/GEO)

- Every tool page renders a visible FAQ section (`toolFaq()`): how the calculator works (formulas + worked example), inputs and results with units, assumptions + reference. Same Q/A pair goes into FAQPage JSON-LD.
- Category pages get a unique two-sentence `intro` from `src/categories/index.ts`.
- `byline` shows "Last reviewed <date>" on tool pages.

## Per-calculator editorial content

- `src/engine/content/<discipline>.ts` holds one `ToolContent` per published slug: a plain-language **How it works** paragraph, a **vars** glossary (symbol → meaning), and an **Origin** story about the formula or its inventor. `tests/content.test.ts` fails if any published tool is missing content or exceeds 60 words per paragraph.
- Each workbench's "Assumptions & source" panel ends with a labelled **Source:** link, and the tool page passes that URL to the `WebApplication` schema as `citation`.
- Formulas render as native MathML via KaTeX at build time (`src/components/Formula.astro` → `katex.renderToString(tex, { output: 'mathml' })`): no client JS, no web fonts, no KaTeX stylesheet. The plain-text formula string stays the key: `src/engine/tex.ts` maps it (plus a generated pattern for converter ratios like `1 m = 1000 mm`) to LaTeX. `tests/tex.test.ts` renders every formula in the registry and fails if a mapping is missing or KaTeX rejects the TeX.

## Build-time text endpoints

| Route | Source | Content |
| --- | --- | --- |
| `/robots.txt` | `src/pages/robots.txt.ts` | allow all + explicit allow for AI/search crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Amazonbot, DuckAssistBot, meta-externalagent, cohere-ai), sitemap + llms.txt pointers |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | every indexable route with `<lastmod>` |
| `/llms.txt` | `src/pages/llms.txt.ts` | concise catalog: disciplines + all calculators + site info pages |
| `/llms-full.txt` | `src/pages/llms-full.txt.ts` | full catalog: inputs, outputs, formulas, worked example, assumptions, reference per tool |

## Maintenance

- Bump `LAST_REVIEWED` in `src/engine/seo.ts` after a content review; it drives sitemap `lastmod` and schema `dateModified` (a unit test asserts ISO format).
- After adding or renaming categories/tools, regenerate the social cards: `npx tsx scripts/generate-og.ts` (Playwright renders 1200×630 PNGs into `public/assets/og/`, 10 files: default + one per discipline). Commit the PNGs.
- Tool pages reuse their category's OG image; other pages use `og-default.png`.
- `public/_headers` adds security headers and long-lived caching for `/_astro/*` on Cloudflare Pages.

## Gates

- `npm run lint`, `npm test` (includes `tests/seo.test.ts`: title budget, description band, 3 FAQ items per published tool, no `undefined`/`NaN` in answers), `npm run build`.
- `npm run test:browser`: `tests/browser/site.browser.ts` asserts FAQ markup, JSON-LD types, `og:image`, `twitter:card`, canonical, and 200s for `llms.txt`, `robots.txt`, `sitemap.xml`.
- Ad env gating is verified by building with `PUBLIC_ADSENSE_CLIENT=ca-pub-…` and grepping the output for `adsbygoogle`, then rebuilding clean and confirming zero hits.
