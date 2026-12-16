/**
 * Engine registry — every calculator definition lives here, one typed
 * definition per tool per src/engine/schema.ts (§10).
 *
 * Counts derive from this registry, never hardcoded anywhere (§20).
 */
import type { CalculatorSpec, EngineRegistry } from './schema';
import { categories } from '../categories/index';
import { pilots } from './pilots';
import { catalog } from './catalog';

const catalogSpecs: CalculatorSpec[] = catalog.map(tool => {
  const category = categories.find(c => c.id === tool.category);
  if (!category) throw new Error(`Unknown category: ${tool.category}`);
  const inputs = tool.fields.map(field => {
    const scale = field.units?.find(u => u.symbol === field.unit);
    return { label: field.label, unit: { symbol: field.unit, siBase: field.units?.find(u => u.factor === 1 && !u.offset)?.symbol ?? field.unit, factor: scale?.factor ?? 1 }, defaultValue: field.value };
  });
  return {
    id: tool.slug, slug: tool.slug, title: tool.title, description: tool.description, category,
    keywords: [...(tool.keywords ?? [])], inputs, outputs: [...tool.outputs], functionId: tool.slug,
    formulas: tool.outputs.map(o => o.formula), layout: 'simple', verificationStatus: 'verified', publishStatus: 'published',
    testCases: [{ input: inputs, expected: { kind: 'ok', value: tool.example[0] } }],
  };
});

/** Canonical engine registry (interface declared in schema.ts, §10). */
export const engineRegistry: EngineRegistry = {
  specs: [
    {
      id: 'ohms-law',
      slug: 'ohms-law',
      title: 'Ohm’s Law Calculator',
      description: 'Calculate voltage, current, resistance, and power for a single resistor using Ohm’s Law.',
      keywords: ['ohms law', 'voltage', 'current', 'resistance', 'ohm'],
      category: categories.find(c => c.id === 'electrical')!,
      inputs: [
        { label: 'Voltage', unit: { symbol: 'V', siBase: 'V', factor: 1 }, defaultValue: 0 },
        { label: 'Current', unit: { symbol: 'A', siBase: 'A', factor: 1 }, defaultValue: 0 },
        { label: 'Resistance', unit: { symbol: 'Ω', siBase: 'Ω', factor: 1 }, defaultValue: 1 },
      ],
      outputs: [
        { label: 'Voltage', formula: 'V = I × R' },
        { label: 'Current', formula: 'I = V / R' },
        { label: 'Resistance', formula: 'R = V / I' },
      ],
      functionId: 'ohms-law',
      formulas: ['V = I × R', 'I = V / R', 'R = V / I'],
      testCases: [
        {
          input: [
            { label: 'Voltage', unit: { symbol: 'V', siBase: 'V', factor: 1 }, defaultValue: 12 },
            { label: 'Current', unit: { symbol: 'A', siBase: 'A', factor: 1 }, defaultValue: 2 },
            { label: 'Resistance', unit: { symbol: 'Ω', siBase: 'Ω', factor: 1 }, defaultValue: 6 },
          ],
          expected: { kind: 'ok', value: 6 },
        },
        {
          input: [
            { label: 'Voltage', unit: { symbol: 'V', siBase: 'V', factor: 1 }, defaultValue: 12 },
            { label: 'Current', unit: { symbol: 'A', siBase: 'A', factor: 1 }, defaultValue: 0 },
            { label: 'Resistance', unit: { symbol: 'Ω', siBase: 'Ω', factor: 1 }, defaultValue: 6 },
          ],
          expected: { kind: 'error', reason: 'Current is zero — division by zero.' },
        },
      ],
      layout: 'simple',
      verificationStatus: 'verified',
      publishStatus: 'published',
      assumptions: 'Assumes a single ohmic resistor at constant temperature, where voltage and current are proportional. In DC circuits power follows P = V × I. Results for real components change with heating and tolerance.',
      reference: { title: 'OpenStax — Ohm’s Law (University Physics Volume 2)', url: 'https://openstax.org/books/university-physics-volume-2/pages/9-4-ohms-law' },
    },
    ...pilots,
    ...catalogSpecs,
  ],
};

export const publishedTools = engineRegistry.specs.filter(spec => spec.verificationStatus === 'verified' && spec.publishStatus === 'published');
export const publishedCategories = categories.filter(category => publishedTools.some(spec => spec.category.id === category.id));

/** Lookup map keyed by slug. */
export const definitionById = new Map<string, CalculatorSpec>(
  engineRegistry.specs.map(s => [s.slug, s]),
);

/** Counts derived from the registry, never hardcoded (§20). */
export const counts = {
  published: () => engineRegistry.specs.filter(s => s.publishStatus === 'published').length,
  verified: () => engineRegistry.specs.filter(s => s.verificationStatus === 'verified').length,
  pending: () => engineRegistry.specs.filter(s => s.verificationStatus === 'pending').length,
};