/**
 * Renders the 1200×630 Open Graph / social preview images into public/assets/og/.
 * Run after adding categories or tools:  npx tsx scripts/generate-og.ts
 * Commit the generated PNGs so builds do not need Playwright.
 */
import { chromium } from 'playwright';
import { mkdirSync, readFileSync } from 'node:fs';
import { publishedCategories, publishedTools } from '../src/engine/index';
import { SITE_NAME } from '../src/engine/seo';

const logo = `data:image/svg+xml;base64,${readFileSync('public/assets/brand/favicon.svg').toString('base64')}`;
const outDir = 'public/assets/og';
mkdirSync(outDir, { recursive: true });

interface Card { file: string; heading: string; sub: string; meta: string; hue: number }

const cards: Card[] = [
  {
    file: 'og-default.png',
    heading: 'Free engineering calculators',
    sub: 'Instant results in your browser. No sign-up, no ads clutter, formulas and worked examples included.',
    meta: `${publishedTools.length} calculators · ${publishedCategories.length} disciplines`,
    hue: 214,
  },
  ...publishedCategories.map(category => ({
    file: `${category.id}.png`,
    heading: category.name,
    sub: category.description,
    meta: `${publishedTools.filter(spec => spec.category.id === category.id).length} free calculators · formula, assumptions, reference`,
    hue: category.hue,
  })),
];

const html = (c: Card) => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #0B1220; color: #F8FAFC;
    font-family: "Segoe UI", system-ui, sans-serif; position: relative; }
  .grid { position: absolute; inset: 0;
    background-image: linear-gradient(rgba(96,165,250,.09) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,.09) 1px, transparent 1px);
    background-size: 48px 48px; }
  .glow { position: absolute; width: 760px; height: 760px; right: -220px; top: -300px; border-radius: 50%;
    background: radial-gradient(circle, hsla(${c.hue}, 90%, 60%, .30), transparent 65%); }
  .wrap { position: absolute; inset: 0; padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 18px; font-size: 30px; font-weight: 700; letter-spacing: -.02em; }
  .brand img { width: 56px; height: 56px; }
  h1 { font-size: 74px; line-height: 1.04; letter-spacing: -.035em; max-width: 1000px; text-wrap: balance; }
  h1 span { color: hsl(${c.hue}, 90%, 68%); }
  p.sub { margin-top: 22px; font-size: 28px; line-height: 1.35; color: #B6C5D8; max-width: 900px; }
  .foot { display: flex; align-items: center; justify-content: space-between; font-size: 24px; color: #B6C5D8; }
  .pill { padding: 12px 22px; border-radius: 999px; background: rgba(96,165,250,.14); border: 1px solid rgba(96,165,250,.45); color: #F8FAFC; font-weight: 600; }
  .url { font-weight: 600; color: #60A5FA; }
</style></head>
<body><div class="grid"></div><div class="glow"></div>
  <div class="wrap">
    <div class="brand"><img src="${logo}" alt="">${SITE_NAME}</div>
    <div><h1>${c.heading}</h1><p class="sub">${c.sub}</p></div>
    <div class="foot"><span class="pill">${c.meta}</span><span class="url">freeengineeringtools.com</span></div>
  </div>
</body></html>`;

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  for (const card of cards) {
    await page.setContent(html(card), { waitUntil: 'load' });
    await page.screenshot({ path: `${outDir}/${card.file}`, type: 'png' });
  }
  await browser.close();
  console.log(`wrote ${cards.length} OG images to ${outDir}`);
}

void main();
