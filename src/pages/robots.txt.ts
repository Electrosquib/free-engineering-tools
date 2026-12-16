const AI_AGENTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended',
  'Amazonbot', 'DuckAssistBot', 'meta-externalagent', 'cohere-ai',
];

export function GET({ site }: { site?: URL }): Response {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs before building robots.txt.');
  const sitemap = new URL('/sitemap.xml', site).href;
  return new Response([
    'User-agent: *',
    'Allow: /',
    '',
    '# AI search and answer engines may crawl and cite this site.',
    ...AI_AGENTS.flatMap(agent => [`User-agent: ${agent}`, 'Allow: /', '']),
    `Sitemap: ${sitemap}`,
    `# Plain-text catalog for language models: ${new URL('/llms.txt', site).href}`,
    '',
  ].join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
