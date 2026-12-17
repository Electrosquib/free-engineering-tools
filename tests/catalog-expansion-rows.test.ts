import { expect, it } from 'vitest';
import { catalogBySlug } from '../src/engine/catalog';
import { runCatalog } from '../src/engine/catalog/run';
import { expansionRows, expansionTools } from '../src/engine/catalog/expansion';

const run = (slug: string, ...values: number[]) => {
  const tool = catalogBySlug.get(slug)!;
  return runCatalog(tool, values.map((value, i) => ({ value, unit: tool.fields[i].unit })));
};
const values = (slug: string, ...vals: number[]) => {
  const r = run(slug, ...vals);
  if (!('values' in r)) throw new Error(`${slug}: ${r.error}`);
  return r.values;
};

it('publishes 200 expression-driven expansion tools with unique slugs and https references', () => {
  expect(expansionRows).toHaveLength(200);
  expect(new Set(expansionTools.map(t => t.slug)).size).toBe(200);
  for (const row of expansionRows) {
    expect(row.outs.length, row.slug).toBeGreaterThan(0);
    expect(row.how.split(/\s+/).length, row.slug).toBeLessThanOrEqual(60);
    expect(row.origin.split(/\s+/).length, row.slug).toBeLessThanOrEqual(60);
    expect(row.ref.url, row.slug).toMatch(/^https:\/\//);
  }
});

it('converter rows scale via the selected unit factor and default to the reference unit', () => {
  expect(values('mass-conversion', 1)).toEqual([1, 1000, 1000000, 0.001, expect.closeTo(2.20462262, 6), expect.closeTo(35.27396195, 5)]);
  expect(values('fuel-economy-conversion', 8)[0]).toBeCloseTo(29.401823, 4);
  expect(values('magnetic-field-strength-conversion', 79.57747154594767)[2]).toBeCloseTo(1, 9);
});

it('unit-carrying inputs are converted to base units before solving', () => {
  expect(values('coulomb-force', 1, 1, 0.1)[0]).toBeCloseTo(0.898755179, 6);
  expect(values('capacitive-reactance', 1000, 100)[0]).toBeCloseTo(1591.549431, 3);
  const coax = values('coax-characteristic-impedance', 250, 100);
  expect(coax[0]).toBeCloseTo(50, 9);
  expect(coax[1]).toBeCloseTo(0.66713, 4);
  expect(values('far-field-distance', 0.3, 900)[0]).toBeCloseTo(0.54037, 4);
  expect(values('antenna-effective-aperture', 900, 6)[0]).toBeCloseTo(0.035152, 4);
  const beta = values('transistor-beta-currents', 100, 0.05);
  expect(beta[0]).toBeCloseTo(5, 9);
  expect(beta[1]).toBeCloseTo(5.05, 9);
});

it('hand-checked formulas match independent calculations', () => {
  expect(values('wind-power-swept-area', 1.225, 80, 10)[1]).toBeCloseTo(3078.76, 1);
  expect(values('compound-interest', 1000, 5, 10, 12)[0]).toBeCloseTo(1647.0095, 3);
  expect(values('hoop-stress-thin-wall', 1, 500, 5)).toEqual([50, 25]);
  expect(values('concrete-volume', 5, 4, 100, 10)).toEqual([2, 2.2, expect.closeTo(2.8775, 3)]);
  expect(values('thermal-r-value', 100, 0.04)[0]).toBeCloseTo(2.5, 9);
  expect(values('torque-lead-screw', 1000, 5, 30)[0]).toBeCloseTo(2.65258, 4);
  expect(values('gcd-lcm', 12, 18)).toEqual([6, 36]);
  expect(values('pendulum-period', 1)[0]).toBeCloseTo(2.00641, 4);
  expect(values('dbuv-to-dbm', 60, 50)[0]).toBeCloseTo(-46.9897, 3);
  expect(values('bayes-probability', 0.01, 0.95, 0.05)[0]).toBeCloseTo(0.161017, 5);
});

it('domain guards reject physically invalid inputs', () => {
  expect(run('boost-duty-cycle', 12, 5)).toHaveProperty('error');
  expect(run('buck-duty-cycle', 5, 12)).toHaveProperty('error');
  expect(run('zener-resistor', 5, 5.1, 10, 5)).toHaveProperty('error');
  expect(run('pythagorean-leg', 3, 4)).toHaveProperty('error');
  expect(run('line-slope-intercept', 2, 1, 2, 5)).toHaveProperty('error');
  expect(run('quadratic-vertex', 0, 2, 1)).toHaveProperty('error');
  expect(run('power-factor-correction-kvar', 100, 0.95, 0.8)).toHaveProperty('error');
});
