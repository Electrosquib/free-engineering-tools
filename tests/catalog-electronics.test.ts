import { expect, test } from 'vitest';
import { electronics } from '../src/engine/catalog/electronics';
import { runCatalog } from '../src/engine/catalog/run';
import type { CatalogTool } from '../src/engine/catalog/types';

function tool(slug: string): CatalogTool {
  const match = electronics.find((entry) => entry.slug === slug);
  expect(match, `${slug} is registered`).toBeDefined();
  return match!;
}

function expectValues(actual: readonly number[] | string, expected: readonly number[]) {
  expect(Array.isArray(actual)).toBe(true);
  if (typeof actual === 'string') return;
  expect(actual).toHaveLength(expected.length);
  expected.forEach((value, i) => {
    if (value === 0) expect(actual[i]).toBe(0);
    else expect(actual[i] / value).toBeCloseTo(1, 10);
  });
}

function expectDefault(slug: string, expected: readonly number[]) {
  const entry = tool(slug);
  expect(entry.category).toBe('electronics');
  expect(entry.outputs).toHaveLength(expected.length);
  expect(entry.reference.url).toMatch(/^https:\/\//);
  const result = runCatalog(entry, entry.fields.map(({ value, unit }) => ({ value, unit })));
  expectValues('values' in result ? result.values : result.error, expected);
  expectValues(entry.example, expected);
}

test('LED resistor uses the available voltage after all series LEDs', () => {
  expectDefault('led-resistor', [250, 0.1]);
  const led = tool('led-resistor');
  expectValues(led.solve([12, 3, 3, 0.025]), [120, 0.075]);
  expect(led.solve([6, 3, 2, 0.01])).toMatch(/exceed/i);
  expect(led.solve([5, 3, 2, 0.01])).toMatch(/exceed/i);
  expect(led.fields[2].integer).toBe(true);
  expect(led.fields[3].units).toContainEqual({ symbol: 'mA', factor: 0.001 });
});

test('RC high-pass reaches the half-power magnitude at cutoff', () => {
  expectDefault('rc-high-pass-filter', [1591.549430918954, 0.532018044501408, -5.481472749042987]);
  const entry = tool('rc-high-pass-filter');
  expectValues(entry.solve([1000, 100e-9, 1591.549430918954]),
    [1591.549430918954, 0.7071067811865475, -3.010299956639812]);
  expect(entry.fields[2].exclusiveMin).toBe(true);
});

test('RL filter reports both output topologies including DC', () => {
  expectDefault('rl-filter', [15915.494309189533, 0.9980319045036448, 0.06270819398473762]);
  expectValues(tool('rl-filter').solve([1000, 0.01, 0]), [15915.494309189533, 1, 0]);
});

test('LC resonant frequency halves when inductance quadruples', () => {
  expectDefault('lc-resonance', [1591.5494309189535]);
  expectValues(tool('lc-resonance').solve([0.04, 1e-6]), [795.7747154594767]);
});

test('Series RLC reports driven resonance and Q with bandwidth', () => {
  expectDefault('rlc-resonance', [1591.5494309189535, 1, 1591.5494309189532]);
  expectValues(tool('rlc-resonance').solve([200, 0.01, 1e-6]),
    [1591.5494309189535, 0.5, 3183.0988618379064]);
});

test('RC step response takes about 2.3 time constants to reach 90%', () => {
  expectDefault('rc-time-constant', [0.0001, 0.00023025850929940457]);
  expectValues(tool('rc-time-constant').solve([2000, 100e-9]), [0.0002, 0.0004605170185988091]);
});

test('RL time constant decreases as total series resistance increases', () => {
  expectDefault('rl-time-constant', [0.00001, 0.00002302585092994046]);
  expectValues(tool('rl-time-constant').solve([2000, 0.01]), [0.000005, 0.00001151292546497023]);
});

test('Inverting amplifier has negative gain', () => {
  expectDefault('inverting-op-amp-gain', [-10]);
  expectValues(tool('inverting-op-amp-gain').solve([10000, 1000]), [-0.1]);
});

test('Non-inverting amplifier includes the unity gain term', () => {
  expectDefault('non-inverting-op-amp-gain', [11]);
  expectValues(tool('non-inverting-op-amp-gain').solve([10000, 0]), [1]);
});

test('Matched differential amplifier applies signed gain to the input difference', () => {
  expectDefault('differential-amplifier-gain', [10, 1]);
  const entry = tool('differential-amplifier-gain');
  expectValues(entry.solve([1000, 10000, 2, 2]), [10, 0]);
  expectValues(entry.solve([1000, 10000, -1, -0.5]), [10, -5]);
});

test('ADC resolution reports code count, bin width and top code', () => {
  expectDefault('adc-resolution', [4096, 0.001, 4095]);
  const entry = tool('adc-resolution');
  expectValues(entry.solve([1, 2]), [2, 1, 1]);
  expect(entry.fields[0]).toMatchObject({ integer: true, min: 1, max: 32 });
});

test('DAC resolution predicts the actual maximum output of a zero-based transfer', () => {
  expectDefault('dac-resolution', [4096, 0.001, 4.095]);
  expectValues(tool('dac-resolution').solve([1, 2]), [2, 1, 1]);
});

test('Ideal ADC quantization returns RMS voltage and full-scale sine SNR', () => {
  expectDefault('adc-quantization-noise', [0.0002886751345948129, 74.0081115499123]);
  expectValues(tool('adc-quantization-noise').solve([12, 8.192]),
    [0.0005773502691896258, 74.0081115499123]);
});

test('Astable 555 charges through both resistors and discharges through one', () => {
  expectDefault('555-timer-astable', [0.002079441541679836, 0.0013862943611198904, 288.5390081777927, 60]);
  expectValues(tool('555-timer-astable').solve([1000, 2000, 2e-6]),
    [0.004158883083359672, 0.002772588722239781, 144.26950408889635, 60]);
});

test('Monostable 555 pulse width grows linearly with resistance', () => {
  expectDefault('555-timer-monostable', [0.010986122886681098]);
  expectValues(tool('555-timer-monostable').solve([20000, 1e-6]), [0.021972245773362196]);
});

test('Capacitor energy is independent of voltage polarity', () => {
  expectDefault('capacitor-energy', [0.03384]);
  const entry = tool('capacitor-energy');
  expectValues(entry.solve([470e-6, -12]), [0.03384]);
  expectValues(entry.solve([470e-6, 0]), [0]);
});

test('Inductor energy is independent of current direction', () => {
  expectDefault('inductor-energy', [0.02]);
  const entry = tool('inductor-energy');
  expectValues(entry.solve([0.01, -2]), [0.02]);
  expectValues(entry.solve([0.01, 0]), [0]);
});

test('MOSFET conduction loss averages on-state dissipation over the full cycle', () => {
  expectDefault('mosfet-conduction-loss', [0.5]);
  const entry = tool('mosfet-conduction-loss');
  expectValues(entry.solve([10, 0.01, 100]), [1]);
  expectValues(entry.solve([10, 0.01, 0]), [0]);
  expectValues(entry.solve([20, 0.01, 50]), [2]);
  expect(entry.fields[2]).toMatchObject({ min: 0, max: 100 });
});

test('Catalog runner normalizes alternate component units before solving', () => {
  const entry = tool('rc-time-constant');
  const result = runCatalog(entry, [{ value: 1, unit: 'kΩ' }, { value: 100, unit: 'nF' }]);
  expectValues('values' in result ? result.values : result.error, [0.0001, 0.00023025850929940457]);
});

test('Catalog runner rejects a fractional ADC bit count', () => {
  expect(runCatalog(tool('adc-resolution'), [{ value: 10.5, unit: 'bits' }, { value: 1, unit: 'V' }]))
    .toMatchObject({ field: 0, error: expect.stringMatching(/whole number/) });
});

test('Electronics catalog contains only the new tools and has no duplicate slugs', () => {
  const slugs = electronics.map(({ slug }) => slug);
  expect(slugs).toHaveLength(18);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(slugs).not.toContain('voltage-divider');
  expect(slugs).not.toContain('rc-low-pass-filter');
});
