import { publishedCategories, publishedTools } from '../engine/index';
import { DEFAULT_DESCRIPTION, LAST_REVIEWED, SITE_NAME } from '../engine/seo';

export function GET({ site }: { site?: URL }): Response {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs before building llms.txt.');
  const url = (path: string) => new URL(path, site).href;
  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `${publishedTools.length} free calculators across ${publishedCategories.length} engineering disciplines. Every calculator runs entirely in the browser, shows its formula, assumptions, and a worked example, and cites a technical reference.`,
    '',
    `Last reviewed: ${LAST_REVIEWED}`,
    '',
    '## Disciplines',
    '',
  ];
  for (const category of publishedCategories) {
    const count = publishedTools.filter(spec => spec.category.id === category.id).length;
    lines.push(`- [${category.name}](${url(`/calculators/${category.id}/`)}): ${category.description} (${count} calculators)`);
  }
  lines.push('', '## Calculators', '');
  for (const category of publishedCategories) {
    lines.push(`### ${category.name}`, '');
    for (const spec of publishedTools.filter(s => s.category.id === category.id)) {
      lines.push(`- [${spec.title}](${url(`/calculators/${spec.slug}/`)}): ${spec.description}`);
    }
    lines.push('');
  }
  lines.push(
    '## Site information',
    '',
    `- [About](${url('/about/')}): who runs the site and why it is free`,
    `- [Methodology](${url('/methodology/')}): how calculators are built, verified, and reviewed`,
    `- [Contact & corrections](${url('/contact/')}): report an error or suggest a calculator`,
    `- [Engineering disclaimer](${url('/disclaimer/')}): verify results before safety-critical use`,
    `- [Full catalog with formulas](${url('/llms-full.txt')}): every calculator with its formulas, inputs, outputs, assumptions, and reference`,
  );
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
