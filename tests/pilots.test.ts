import { expect, it } from 'vitest';
import { calculatePilot } from '../src/engine/pilot-math';
import { pilots } from '../src/engine/pilots';

it.each(pilots)('$title matches its worked example in base units', spec => {
  const { input, expected } = spec.testCases[0];
  const result = calculatePilot(spec.functionId, input.map(field => field.defaultValue! * field.unit.factor));
  if (!('values' in result) || expected.kind !== 'ok') throw new Error('Invalid example');
  expect(result.values[0]).toBeCloseTo(expected.value, 5);
});

it('calculates the unloaded divider even if the direct sum overflows', () => {
  expect(calculatePilot('voltage-divider', [12, 2000, 1000])).toEqual({ values: [4] });
  expect(calculatePilot('voltage-divider', [12, 1e308, 1e308])).toEqual({ values: [6] });
  expect(calculatePilot('voltage-divider', [12, 1000, 0])).toEqual({ values: [0] });
  expect(calculatePilot('voltage-divider', [12, 0, 0])).toHaveProperty('error');
});

it('returns the cutoff, DC gain, and gain at signal frequency', () => {
  const result = calculatePilot('rc-low-pass-filter', [1000, 1e-7, 1000]);
  if (!('values' in result)) throw new Error(result.error);
  expect(result.values[0]).toBeCloseTo(1591.5494309, 6);
  expect(result.values[1]).toBeCloseTo(-1.4450701, 5);
  expect(calculatePilot('rc-low-pass-filter', [1, 1, 0])).toEqual({ values: [1 / (2 * Math.PI), 0] });
  const cutoff = calculatePilot('rc-low-pass-filter', [1, 1, 1 / (2 * Math.PI)]);
  if (!('values' in cutoff)) throw new Error(cutoff.error);
  expect(cutoff.values[1]).toBeCloseTo(-3.01029996, 7);
  expect(calculatePilot('rc-low-pass-filter', [0, 1, 1])).toHaveProperty('error');
});

it('estimates battery runtime using capacity and current on matching amp scales', () => {
  expect(calculatePilot('battery-runtime', [2.5, 0.25])).toEqual({ values: [10] });
  expect(calculatePilot('battery-runtime', [0, 0.25])).toEqual({ values: [0] });
  expect(calculatePilot('battery-runtime', [2.5, 0])).toHaveProperty('error');
  expect(calculatePilot('battery-runtime', [1e308, 1e-100])).toHaveProperty('error');
});

it('calculates isotropic free-space loss and rejects zero distance or frequency', () => {
  const result = calculatePilot('free-space-path-loss', [2.4e9, 1000]);
  if (!('values' in result)) throw new Error(result.error);
  expect(result.values[0]).toBeCloseTo(100.052, 3);
  expect(calculatePilot('free-space-path-loss', [0, 1000])).toHaveProperty('error');
  expect(calculatePilot('free-space-path-loss', [2.4e9, 0])).toHaveProperty('error');
});

it('rejects invalid quantities and incomplete input', () => {
  expect(calculatePilot('voltage-divider', [12, -10, 20])).toHaveProperty('error');
  expect(calculatePilot('battery-runtime', [NaN, 1])).toHaveProperty('error');
  expect(calculatePilot('battery-runtime', [2])).toHaveProperty('error');
});
