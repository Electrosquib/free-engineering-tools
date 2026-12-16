export function GET({ site }: { site?: URL }): Response {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs before building robots.txt.');
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}