import { publishedCategories, publishedTools } from '../engine/index';
import { LAST_REVIEWED } from '../engine/seo';

const staticPaths = [
  '/', '/calculators/', '/about/', '/methodology/', '/contact/', '/privacy/', '/terms/', '/disclaimer/',
];

export function GET({ site }: { site?: URL }): Response {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs before building the sitemap.');
  const paths = new Set([
    ...staticPaths,
    ...publishedCategories.map(category => `/calculators/${category.id}/`),
    ...publishedTools.map(spec => `/calculators/${spec.slug}/`),
  ]);
  const escapeXml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const entries = [...paths].sort().map(path => `  <url><loc>${escapeXml(new URL(path, site).href)}</loc><lastmod>${LAST_REVIEWED}</lastmod></url>`);
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>\n',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
