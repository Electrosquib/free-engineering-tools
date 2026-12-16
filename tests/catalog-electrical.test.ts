import { expect, it } from 'vitest';
import { electrical } from '../src/engine/catalog/electrical';
import { runCatalog } from '../src/engine/catalog/run';

function tool(slug: string) {
  const entry = electrical.find(item => item.slug === slug);
  if (!entry) throw new Error(`Missing electrical calculator: ${slug}`);
  return entry;
}

it('leaves all three Ohm’s-law modes to the existing dedicated workbench', () => {
  expect(electrical.some(({ slug }) => /^ohms-law(?:-|$)/.test(slug))).toBe(false);
});

it('uses the entire specified DC current path for cable resistance and drop', () => {
  const result = tool('voltage-drop').solve([2e-8, 50, 2.5e-6, 3]);
  expect(result[0]).toBeCloseTo(0.4, 10);
  expect(result[1]).toBeCloseTo(1.2, 10);
});

it('retains the cable resistance when no current flows', () => {
  expect(tool('voltage-drop').solve([2e-8, 10, 1e-6, 0])).toEqual([0.2, 0]);
});

it('converts amperes to real watts at non-unity power factor', () => {
  expect(tool('amps-to-watts').solve([120, 10, 0.75])).toEqual([900]);
});

it('converts real watts to amperes at non-unity power factor', () => {
  expect(tool('watts-to-amps').solve([900, 120, 0.75])).toEqual([10]);
});

it('uses line-to-line voltage for the three-phase power triangle', () => {
  const result = tool('three-phase-power').solve([400, 10, 0.8]);
  if (typeof result === 'string') throw new Error(result);
  expect(result[0]).toBeCloseTo(5542.562584, 5);
  expect(result[1]).toBeCloseTo(6928.203230, 5);
  expect(result[2]).toBeCloseTo(4156.921938, 5);
});

it('returns zero reactive power at unity power factor', () => {
  const result = tool('three-phase-power').solve([400, 10, 1]);
  expect(result[2]).toBe(0);
});

it('uses a signed reactive input without reversing power factor', () => {
  expect(tool('power-factor').solve([300, -400])).toEqual([0.6, 500]);
});

it('has zero power factor for a purely reactive nonzero load', () => {
  expect(tool('power-factor').solve([0, 600])).toEqual([0, 600]);
});

it('rejects power factor for a zero apparent power load', () => {
  expect(tool('power-factor').solve([0, 0])).toMatch(/undefined/i);
});

it('reports the transformer ratio in secondary-to-primary order', () => {
  expect(tool('transformer-turns-ratio').solve([24, 60, 180])).toEqual([3, 72]);
});

it('converts sinusoidal peak voltage to RMS', () => {
  const result = tool('rms-voltage').solve([10]);
  expect(result[0]).toBeCloseTo(7.071067812, 8);
});

it('normalizes power and time before calculating energy and cost', () => {
  expect(runCatalog(tool('electrical-energy-cost'), [
    { value: 0.75, unit: 'kW' }, { value: 120, unit: 'min' }, { value: 0.25, unit: 'USD/kWh' },
  ])).toEqual({ values: [1.5, 0.375] });
});

it('reports energy even at a zero electricity rate', () => {
  expect(tool('electrical-energy-cost').solve([750, 7200, 0])).toEqual([1.5, 0]);
});

it('adds series resistances and uses the reciprocal sum for parallel resistors', () => {
  expect(tool('resistors-series-parallel').solve([6, 3])).toEqual([9, 2]);
});

it('adds parallel capacitances and uses the reciprocal sum for series capacitors', () => {
  const result = tool('capacitors-series-parallel').solve([6e-6, 3e-6]);
  expect(result[0]).toBeCloseTo(2e-6, 14);
  expect(result[1]).toBeCloseTo(9e-6, 14);
});

it('adds series inductances and uses the reciprocal sum for parallel uncoupled inductors', () => {
  const result = tool('inductors-series-parallel').solve([0.006, 0.003]);
  expect(result[0]).toBeCloseTo(0.009, 11);
  expect(result[1]).toBeCloseTo(0.002, 11);
});

it('avoids intermediate overflow when both equivalent resistances are finite', () => {
  expect(tool('resistors-series-parallel').solve([1e200, 1e200])).toEqual([2e200, 5e199]);
});

it.each(electrical)('$slug matches its worked example with default displayed units', entry => {
  const result = runCatalog(entry, entry.fields.map(({ value, unit }) => ({ value, unit })));
  if ('error' in result) throw new Error(result.error);
  expect(result.values).toHaveLength(entry.example.length);
  result.values.forEach((actual, i) => {
    const expected = entry.example[i];
    if (expected === 0) expect(actual).toBe(0);
    else expect(actual / expected).toBeCloseTo(1, 8);
  });
});

it('rejects zero power factor when inferring current from real power', () => {
  const entry = tool('watts-to-amps');
  const inputs = entry.fields.map(({ value, unit }) => ({ value, unit }));
  inputs[2].value = 0;
  expect(runCatalog(entry, inputs)).toHaveProperty('field', 2);
});

it('rejects a fractional transformer winding count', () => {
  const entry = tool('transformer-turns-ratio');
  const inputs = entry.fields.map(({ value, unit }) => ({ value, unit }));
  inputs[1].value = 2.5;
  expect(runCatalog(entry, inputs)).toHaveProperty('field', 1);
});

it('rejects zero conductor area before using it as a denominator', () => {
  const entry = tool('voltage-drop');
  const inputs = entry.fields.map(({ value, unit }) => ({ value, unit }));
  inputs[2].value = 0;
  expect(runCatalog(entry, inputs)).toHaveProperty('field', 2);
});

it('rejects overflowing electrical power instead of returning infinity', () => {
  expect(runCatalog(tool('amps-to-watts'), [
    { value: 1e300, unit: 'V' }, { value: 1e300, unit: 'A' }, { value: 1, unit: '' },
  ])).toHaveProperty('error');
});
