import { expect, it } from 'vitest';
import type { CatalogTool } from '../src/engine/catalog/types';
import { energy } from '../src/engine/catalog/energy';
import { runCatalog } from '../src/engine/catalog/run';

function tool(slug: string): CatalogTool {
  const item = energy.find(entry => entry.slug === slug);
  if (!item) throw new Error(`Missing energy calculator: ${slug}`);
  return item;
}

function expectResult(slug: string, input: readonly number[], expected: readonly number[]) {
  const actual = tool(slug).solve(input);
  if (typeof actual === 'string') throw new Error(actual);
  expect(actual).toHaveLength(expected.length);
  expected.forEach((value, index) => expect(actual[index]).toBeCloseTo(value, 10));
}

it('estimates usable battery capacity from current and runtime', () => {
  expectResult('battery-capacity', [0.35, 7.5], [2.625]);
  expectResult('battery-capacity', [0, 7.5], [0]);
  expect(runCatalog(tool('battery-capacity'), [{ value: 0.35, unit: 'A' }, { value: 7.5, unit: 'h' }])).toEqual({ values: [2.625] });
  expect(runCatalog(tool('battery-capacity'), [{ value: 350, unit: 'mA' }, { value: 450, unit: 'min' }])).toEqual({ values: [expect.closeTo(2.625, 10)] });
});

it('computes nominal identical-cell pack ratings and rejects an inexact cell count', () => {
  expectResult('battery-pack-configuration', [3.2, 2.5, 3, 4], [9.6, 10, 96, 12]);
  expectResult('battery-pack-configuration', [1.2, 2, 1, 1], [1.2, 2, 2.4, 1]);
  expect(tool('battery-pack-configuration').solve([3.2, 2.5, Number.MAX_SAFE_INTEGER, 2])).toMatch(/cell count/i);
  expect(runCatalog(tool('battery-pack-configuration'), [{ value: 3.2, unit: 'V' }, { value: 2.5, unit: 'Ah' }, { value: 1.5, unit: 'cells' }, { value: 1, unit: 'strings' }])).toMatchObject({ field: 2 });
});

it('estimates charge time over a state-of-charge interval using the average net charge rate', () => {
  expectResult('battery-charging-time', [5, 20, 80, 1.25], [2.4]);
  expectResult('battery-charging-time', [5, 80, 80, 1.25], [0]);
  expect(tool('battery-charging-time').solve([5, 80, 20, 1.25])).toMatch(/target.*starting/i);
});

it('reports nominal battery energy in watt-hours and kilowatt-hours', () => {
  expectResult('battery-energy', [36, 12.5], [450, 0.45]);
  expectResult('battery-energy', [36, 0], [0, 0]);
});

it('converts energy to charge at a specified positive voltage', () => {
  expectResult('watt-hours-to-amp-hours', [108, 36], [3]);
  expectResult('watt-hours-to-amp-hours', [0, 36], [0]);
  expect(runCatalog(tool('watt-hours-to-amp-hours'), [{ value: 108, unit: 'Wh' }, { value: 0, unit: 'V' }])).toMatchObject({ field: 1 });
});

it('converts charge in milliamp-hours and voltage to watt-hours', () => {
  expectResult('amp-hours-to-watt-hours', [2.5, 3.6], [9]);
  expect(runCatalog(tool('amp-hours-to-watt-hours'), [{ value: 2500, unit: 'mAh' }, { value: 3.6, unit: 'V' }])).toEqual({ values: [9] });
  expectResult('amp-hours-to-watt-hours', [0, 3.6], [0]);
});

it('estimates daily AC solar production using equivalent sun hours and a derate', () => {
  expectResult('solar-panel-energy-production', [0.45, 5, 80], [1.8]);
  expectResult('solar-panel-energy-production', [0.45, 0, 80], [0]);
  expect(runCatalog(tool('solar-panel-energy-production'), [{ value: 450, unit: 'W' }, { value: 5, unit: 'h/day' }, { value: 80, unit: '%' }])).toEqual({ values: [expect.closeTo(1.8, 10)] });
});

it('estimates DC array capacity needed for a daily AC energy target', () => {
  expectResult('solar-array-sizing', [12, 4, 75], [4]);
  expectResult('solar-array-sizing', [0, 4, 75], [0]);
  expect(runCatalog(tool('solar-array-sizing'), [{ value: 12, unit: 'kWh/day' }, { value: 0, unit: 'h/day' }, { value: 75, unit: '%' }])).toMatchObject({ field: 1 });
  expect(runCatalog(tool('solar-array-sizing'), [{ value: 12, unit: 'kWh/day' }, { value: 4, unit: 'h/day' }, { value: 0, unit: '%' }])).toMatchObject({ field: 2 });
});

it('estimates storage energy for autonomy with a discharge limit and delivery loss', () => {
  expectResult('solar-battery-sizing', [6, 2, 80, 75], [20]);
  expectResult('solar-battery-sizing', [6, 0.5, 100, 100], [3]);
  expect(runCatalog(tool('solar-battery-sizing'), [{ value: 6, unit: 'kWh/day' }, { value: 2, unit: 'days' }, { value: 0, unit: '%' }, { value: 75, unit: '%' }])).toMatchObject({ field: 2 });
});

it('computes steady-state inverter efficiency and power loss', () => {
  expectResult('inverter-efficiency', [625, 500], [80, 125]);
  expectResult('inverter-efficiency', [50, 0], [0, 50]);
  expect(tool('inverter-efficiency').solve([500, 625])).toMatch(/output.*input/i);
});

it('estimates UPS runtime in minutes from usable DC energy and real AC load', () => {
  expectResult('ups-runtime', [150, 240, 80], [30]);
  expectResult('ups-runtime', [0, 240, 80], [0]);
  expect(runCatalog(tool('ups-runtime'), [{ value: 150, unit: 'Wh' }, { value: 0, unit: 'W' }, { value: 80, unit: '%' }])).toMatchObject({ field: 1 });
});

it('uses the requested increase in charge and estimated net power to time EV charging', () => {
  expectResult('ev-charging-time', [80, 10, 70, 8, 75], [8, 48]);
  expectResult('ev-charging-time', [80, 70, 70, 8, 75], [0, 0]);
  expect(tool('ev-charging-time').solve([80, 70, 10, 8, 75])).toMatch(/target.*starting/i);
});

it('reports annual energy and cost differences, including a cost increase', () => {
  expectResult('energy-cost-savings', [150, 50, 10, 250, 0.2], [250, 50]);
  expectResult('energy-cost-savings', [50, 150, 10, 250, 0.2], [-250, -50]);
  expectResult('energy-cost-savings', [150, 50, 10, 250, 0], [250, 0]);
});

it('estimates simple solar payback only when recurring net savings are positive', () => {
  expectResult('solar-payback-period', [10000, 1300, 50], [8, 1250]);
  expectResult('solar-payback-period', [0, 1300, 50], [0, 1250]);
  expect(tool('solar-payback-period').solve([10000, 50, 50])).toMatch(/positive net.*savings/i);
  expect(tool('solar-payback-period').solve([10000, 50, 60])).toMatch(/positive net.*savings/i);
});

it('lists fourteen distinct energy calculators without duplicating battery runtime', () => {
  const slugs = energy.map(entry => entry.slug);
  expect(new Set(slugs).size).toBe(14);
  expect(slugs).toHaveLength(14);
  expect(slugs).not.toContain('battery-runtime');
  expect(energy.every(entry => entry.category === 'energy')).toBe(true);
});

it.each(energy.map(entry => [entry.slug, entry] as const))('matches the published default example for %s', (_slug, entry) => {
  const result = runCatalog(entry, entry.fields.map(({ value, unit }) => ({ value, unit })));
  expect(entry.example).toHaveLength(entry.outputs.length);
  expect(result).toEqual({ values: entry.example.map(value => expect.closeTo(value, 10)) });
});
