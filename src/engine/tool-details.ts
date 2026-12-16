import { pilots } from './pilots';
import { catalogBySlug } from './catalog';
import { formatNumber } from './format';
import type { CalculatorSpec } from './schema';

export interface ToolDetails {
  assumptions?: string;
  reference?: { title: string; url: string };
  example?: string;
  outputUnits: string[];
}

/** Extra per-tool content (assumptions, reference, worked example) from the pilot or catalog registry. */
export function toolDetails(spec: CalculatorSpec): ToolDetails {
  const pilot = pilots.find(p => p.slug === spec.slug);
  const catalogTool = catalogBySlug.get(spec.slug);
  const example = pilot?.example ?? (catalogTool
    ? `${catalogTool.fields.map(f => `${f.label}: ${formatNumber(f.value)}${f.unit ? ` ${f.unit}` : ''}`).join('; ')}. Results: ${catalogTool.outputs.map((o, i) => `${o.label}: ${formatNumber(catalogTool.example[i])}${o.unit ? ` ${o.unit}` : ''}`).join('; ')}.`
    : undefined);
  return {
    assumptions: pilot?.assumptions ?? catalogTool?.assumptions ?? spec.assumptions,
    reference: pilot?.reference ?? catalogTool?.reference ?? spec.reference,
    example,
    outputUnits: spec.outputs.map((_, i) => catalogTool?.outputs[i]?.unit ?? pilot?.outputUnits[i] ?? ''),
  };
}
