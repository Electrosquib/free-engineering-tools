import { expect, it } from 'vitest';
import { definitionById } from '../src/engine';
import { conversions } from '../src/engine/catalog/conversions';
import { runCatalog } from '../src/engine/catalog/run';

it('registers a unit converter and its discipline for static navigation', () => {
  const tool = definitionById.get('length-conversion');
  expect(tool?.category.id).toBe('conversions');
  expect(tool?.publishStatus).toBe('published');
});

const bySlug = (slug: string) => conversions.find(t => t.slug === slug)!;
it('converts international lengths and respects units', () => {
  const result = runCatalog(bySlug('length-conversion'), [{ value: 1, unit: 'mi' }]);
  expect('values' in result && result.values[0]).toBeCloseTo(1609.344, 8);
  expect(runCatalog(bySlug('length-conversion'), [{ value: 1, unit: 'gal US' }])).toHaveProperty('error');
});
it('applies unit offsets at freezing and permits absolute zero but not below', () => {
  const tool = bySlug('temperature-conversion');
  const result = runCatalog(tool, [{ value: 32, unit: '°F' }]);
  expect('values' in result && result.values[0]).toBeCloseTo(273.15, 8);
  expect('values' in runCatalog(tool, [{ value: -459.67, unit: '°F' }])).toBe(true);
  expect(runCatalog(tool, [{ value: -459.671, unit: '°F' }])).toHaveProperty('error');
  expect(runCatalog(tool, [{ value: -1, unit: 'K' }])).toHaveProperty('error');
});
it('rejects missing/nonfinite values and calculation overflow', () => {
  const tool = bySlug('length-conversion');
  expect(runCatalog(tool, [])).toHaveProperty('error');
  expect(runCatalog(tool, [{ value: NaN, unit: 'm' }])).toHaveProperty('error');
  expect(runCatalog(tool, [{ value: 1e308, unit: 'mi' }])).toHaveProperty('error');
});
it.each([
  ['area-conversion', 'acre', 4046.8564224], ['volume-conversion', 'gal US', 0.003785411784],
  ['pressure-conversion', 'atm', 101325], ['energy-conversion', 'kWh', 3600000],
  ['power-conversion', 'kW', 1000], ['speed-conversion', 'mph', 0.44704],
  ['frequency-conversion', 'MHz', 1e6], ['data-rate-conversion', 'MiB/s', 8388608],
])('converts %s to its base unit', (slug, unit, expected) => {
  const result = runCatalog(bySlug(slug), [{ value: 1, unit }]);
  expect('values' in result && result.values[0]).toBeCloseTo(expected, 8);
});
