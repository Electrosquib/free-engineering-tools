import { expect, it } from 'vitest';
import { catalogBySlug } from '../src/engine/catalog';
import { runCatalog } from '../src/engine/catalog/run';

const run = (slug: string, ...values: number[]) => {
  const tool = catalogBySlug.get(slug)!;
  return runCatalog(tool, values.map((value, i) => ({ value, unit: tool.fields[i].unit })));
};

it('axial stress keeps the sign for compression and rejects zero area', () => {
  expect(run('axial-stress', -1000, 0.0001)).toEqual({ values: [-10, -1e7] });
  expect(run('axial-stress', 1000, 0)).toHaveProperty('error');
});

it('AWG conversion covers 0000 through 40 and rejects fractional gauges', () => {
  const big = run('wire-size-awg', -3);
  if (!('values' in big)) throw new Error(big.error);
  expect(big.values[0]).toBeCloseTo(11.684, 3);
  expect(big.values[1]).toBeCloseTo(0.46, 4);
  const thin = run('wire-size-awg', 40);
  if (!('values' in thin)) throw new Error(thin.error);
  expect(thin.values[0]).toBeCloseTo(0.07987, 4);
  expect(run('wire-size-awg', 12.5)).toHaveProperty('error');
});

it('battery C-rate and run time are reciprocal and 1C equals capacity in amps', () => {
  expect(run('battery-c-rate', 2000, 4000)).toEqual({ values: [2, 0.5, 2000] });
});

it('Wheatstone balance solves the unknown arm and rejects a zero arm', () => {
  expect(run('wheatstone-bridge', 120, 120, 470)).toEqual({ values: [470, 1] });
  expect(run('wheatstone-bridge', 0, 1, 1)).toHaveProperty('error');
});

it('cantilever deflection matches a hand calculation and rejects out-of-range deflection', () => {
  expect(run('cantilever-deflection', 100, 2, 200, 1e6)).toEqual({ values: [1.3333333333333333, 0.0013333333333333333] });
  // span/10 limit: 100 N on a very thin 1 m beam exceeds small-deflection range
  expect(run('cantilever-deflection', 1000, 1, 1, 1)).toHaveProperty('error');
});

it('trapezoid area matches (a + b) h / 2 and the isosceles side', () => {
  expect(run('trapezoid-area', 3, 5, 2)).toEqual({ values: [8, 4, 2.23606797749979] });
});

it('adds six published tools with unique slugs across categories', () => {
  for (const slug of ['axial-stress', 'trapezoid-area', 'wire-size-awg', 'battery-c-rate', 'wheatstone-bridge', 'cantilever-deflection']) {
    expect(catalogBySlug.get(slug), slug).toBeDefined();
  }
});
