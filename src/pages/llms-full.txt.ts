import { publishedCategories, publishedTools } from '../engine/index';
import { DEFAULT_DESCRIPTION, LAST_REVIEWED, SITE_NAME } from '../engine/seo';
import { toolDetails } from '../engine/tool-details';

export function GET({ site }: { site?: URL }): Response {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs before building llms-full.txt.');
  const url = (path: string) => new URL(path, site).href;
  const lines: string[] = [
    `# ${SITE_NAME} — full calculator catalog`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `Last reviewed: ${LAST_REVIEWED}. Compiled from the same registry that renders every page. Results are ideal-model estimates; verify before safety-critical use.`,
    '',
  ];
  for (const category of publishedCategories) {
    lines.push(`## ${category.name}`, '', `${category.description} ${category.intro}`, '', `Index: ${url(`/calculators/${category.id}/`)}`, '');
    for (const spec of publishedTools.filter(s => s.category.id === category.id)) {
      const details = toolDetails(spec);
      lines.push(`### ${spec.title}`, '', `URL: ${url(`/calculators/${spec.slug}/`)}`, `Summary: ${spec.description}`);
      lines.push(`Inputs: ${spec.inputs.map(input => `${input.label} (${input.unit.symbol})`).join(', ')}`);
      lines.push(`Outputs: ${spec.outputs.map((output, i) => `${output.label}${details.outputUnits[i] ? ` (${details.outputUnits[i]})` : ''}`).join(', ')}`);
      lines.push(`Formulas: ${spec.formulas.join('; ')}`);
      if (details.example) lines.push(`Worked example: ${details.example}`);
      if (details.assumptions) lines.push(`Assumptions: ${details.assumptions}`);
      if (details.reference) lines.push(`Reference: ${details.reference.title} — ${details.reference.url}`);
      lines.push('');
    }
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
