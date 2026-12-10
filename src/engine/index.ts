/**
 * Engine registry — every calculator definition lives here, one typed
 * definition per tool per src/engine/schema.ts (§10).
 *
 * Counts derive from this registry, never hardcoded anywhere (§20).
 */
import type { CalculatorSpec, EngineRegistry } from './schema';
import { categories } from '../categories/index';

/** Canonical engine registry (interface declared in schema.ts, §10). */
export const engineRegistry: EngineRegistry = {
  specs: [
    {
      id: 'ohms-law',
      slug: 'ohms-law',
      title: 'Ohm’s Law Calculator',
      description: 'V = I × R, and the three rearrangements of it. Free, browser-only, no sign-up.',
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
      verificationStatus: 'pending',
      publishStatus: 'unpublished',
    },
  ],
};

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