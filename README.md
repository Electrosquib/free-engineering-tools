# Free Engineering Tools

A static, browser-only engineering calculator site. See [AGENTS.md](AGENTS.md) for project rules and [PROJECT_SPEC.md](PROJECT_SPEC.md) for the full scope.

## Run and verify

Use Node.js 22 (the CI version) and npm from the repository root:

```sh
npm ci
npm run dev
```

For a release candidate:

```sh
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:browser
```

On Linux CI, use `npx playwright install --with-deps chromium` to install the browser and system libraries. `npm run preview` serves the built site for manual checks. GitHub Actions runs the release gates and packages `dist/` as `free-engineering-tools-site`; it does not deploy.

## Prepare a static deployment

1. Before making the site public, review the privacy and terms pages against the actual operator and hosting setup. Leave ads and analytics disabled until valid publisher details and any required consent controls are ready. Never send calculator inputs to analytics.
2. Upload the **contents of `dist/`**, including `404.html`, `robots.txt`, and `sitemap.xml`, to a static host (target: [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)). Do not add a server runtime or an SPA catch-all rewrite. If using a Git-connected Pages build instead, use the repository root, Node.js 22, build command `npm run build`, and output directory `dist`.
3. In [Cloudflare Pages custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/), attach `freeengineeringtools.com` after configuring the domain’s Cloudflare zone. `astro.config.mjs` is the source for the canonical origin; if the production domain changes, update it and rebuild before uploading. Redirect alternate production hostnames to the canonical one; keep pre-release previews private or out of search.
4. After upload, verify the homepage, calculator directory and one calculator load over HTTPS, an unknown URL returns HTTP 404 with the custom page, and `robots.txt` points to the sitemap. Check that sitemap locations match their pages’ canonical tags.

Live: https://freeengineeringtools.com (Cloudflare Pages project `free-engineering-tools`, also at https://free-engineering-tools.pages.dev). Redeploy with `npx wrangler pages deploy dist --project-name=free-engineering-tools --branch=main` after `npm run build`.

The sitemap includes published calculators, their populated categories, and static public pages. When adding a static page, update `src/pages/sitemap.xml.ts` if it should be indexed.

`public/_headers` (security headers + immutable caching for `/_astro/*`) is copied into `dist/` for Cloudflare Pages. SEO, structured data, and the `/llms.txt` / `/llms-full.txt` answer-engine files are documented in [docs/SEO.md](docs/SEO.md); regenerate social preview cards with `npx tsx scripts/generate-og.ts`.