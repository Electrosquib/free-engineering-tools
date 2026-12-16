import { describe, expect, it } from 'vitest';
import { rf } from '../src/engine/catalog/rf';
import { runCatalog } from '../src/engine/catalog/run';

function tool(slug: string) {
  const entry = rf.find((item) => item.slug === slug);
  expect(entry, `missing calculator: ${slug}`).toBeDefined();
  return entry!;
}

function result(slug: string, values: readonly number[]) {
  const output = tool(slug).solve(values);
  expect(typeof output, String(output)).not.toBe('string');
  return output as readonly number[];
}

describe('civilian RF catalog', () => {
  it('accounts for gains, losses and a negative link margin', () => {
    expect(result('rf-link-budget', [10, -2, 3, 90, 1, 2, -80])).toEqual([7, -82, -2]);
  });

  it('converts absolute power using the correct milliwatt and watt references', () => {
    expect(result('dbm-to-watts', [0])[0]).toBeCloseTo(0.001, 12);
    expect(result('dbm-to-watts', [30])[0]).toBe(1);
    expect(result('watts-to-dbm', [0.000001])[0]).toBe(-30);
    expect(result('dbw-conversion', [-30])).toEqual([0.001, 0]);
  });

  it('documents zero-watt and negative-infinity limits without emitting infinities', () => {
    expect(tool('watts-to-dbm').fields[0]).toMatchObject({ min: 0, exclusiveMin: true });
    expect(tool('watts-to-dbm').assumptions).toContain('−∞ dBm');
    expect(tool('dbm-to-watts').assumptions).toContain('−∞ dBm');
    expect(tool('dbw-conversion').assumptions).toContain('−∞ dBW');
  });

  it('distinguishes medium propagation speed from the exact vacuum speed', () => {
    expect(result('wavelength', [100e6, 200e6])).toEqual([2]);
    expect(result('frequency-to-wavelength', [299.792458e6])).toEqual([1]);
    expect(tool('wavelength').fields[0]).toMatchObject({ min: 0, exclusiveMin: true });
    expect(tool('frequency-to-wavelength').fields[0]).toMatchObject({ min: 0, exclusiveMin: true });
  });

  it('computes ideal and shortened antenna element lengths', () => {
    expect(result('antenna-dipole-length', [299.792458e6, 0.96])).toEqual([0.48, 0.24]);
    expect(result('quarter-wave-antenna-length', [299.792458e6, 1])).toEqual([0.25]);
    expect(tool('antenna-dipole-length').fields[1]).toMatchObject({ min: 0, exclusiveMin: true, max: 1 });
  });

  it.each([
    ['vswr', 3], ['return-loss', 6.020599913279624], ['mismatch-loss', 1.2493873660829993],
  ] as const)('%s uses the voltage reflection magnitude, not the reflected power ratio', (slug, expected) => {
    expect(result(slug, [0.5])[0]).toBeCloseTo(expected, 12);
  });

  it('preserves the sign of reflection from a purely resistive load', () => {
    expect(result('reflection-coefficient', [25, 75])).toEqual([-0.5, 0.5, 25]);
    expect(result('reflection-coefficient', [0, 50])).toEqual([-1, 1, 100]);
    expect(result('reflection-coefficient', [50, 50])).toEqual([0, 0, 0]);
  });

  it('keeps exact finite match endpoints and excludes infinite endpoints', () => {
    expect(result('vswr', [0])).toEqual([1]);
    expect(result('mismatch-loss', [0])).toEqual([0]);
    expect(result('return-loss', [1])).toEqual([0]);
    expect(tool('return-loss').fields[0]).toMatchObject({ min: 0, exclusiveMin: true, max: 1 });
    expect(tool('return-loss').assumptions).toContain('+∞');
    for (const slug of ['vswr', 'mismatch-loss']) {
      expect(tool(slug).solve([1])).toMatch(/infinite/i);
    }
    expect(result('mismatch-loss', [1e-12])[0]).toBeGreaterThan(0);
  });

  it('uses both path segments and scales Fresnel radius with square root of the zone order', () => {
    expect(result('fresnel-zone', [2_997_924_580, 500, 500, 1])[0]).toBeCloseTo(5, 12);
    expect(result('fresnel-zone', [2_997_924_580, 200, 800, 4])[0]).toBeCloseTo(8, 12);
    expect(tool('fresnel-zone').fields[3]).toMatchObject({ integer: true, min: 1 });
  });

  it('computes the classical matched-source kTB noise', () => {
    const [watts, dbm] = result('thermal-noise', [290, 1e6]);
    expect(watts / 4.0038821e-15).toBeCloseTo(1, 12);
    expect(dbm).toBeCloseTo(-113.97518719422811, 10);
    expect(result('thermal-noise', [290, 1])[1]).toBeCloseTo(dbm - 60, 10);
    expect(tool('thermal-noise').fields.slice(0, 2)).toEqual(expect.arrayContaining([
      expect.objectContaining({ label: 'Noise temperature', min: 0, exclusiveMin: true }),
      expect.objectContaining({ label: 'Equivalent noise bandwidth', min: 0, exclusiveMin: true }),
    ]));
  });

  it('uses 290 K noise plus receiver noise figure and the required SNR', () => {
    expect(result('receiver-sensitivity', [1e6, 5, 10])[0]).toBeCloseTo(-98.97518719422811, 10);
    expect(result('receiver-sensitivity', [1e6, 0, -3])[0]).toBeCloseTo(-116.97518719422811, 10);
  });

  it('reports signed one-way Doppler shift and exactly zero shift at rest', () => {
    const approaching = result('doppler-frequency', [299_792_458, 30]);
    const receding = result('doppler-frequency', [299_792_458, -30]);
    expect(approaching[0]).toBeCloseTo(30, 12);
    expect(approaching[1]).toBe(299_792_488);
    expect(receding[0]).toBeCloseTo(-30, 12);
    expect(receding[1]).toBe(299_792_428);
    expect(result('doppler-frequency', [299_792_458, 0])).toEqual([0, 299_792_458]);
  });

  it('runs all default examples through the shared validator without duplicating the pilot', () => {
    expect(rf).toHaveLength(16);
    expect(new Set(rf.map(({ slug }) => slug)).size).toBe(rf.length);
    expect(rf.some(({ slug }) => slug === 'free-space-path-loss')).toBe(false);
    for (const entry of rf) {
      const actual = runCatalog(entry, entry.fields.map(({ value, unit }) => ({ value, unit })));
      expect(actual, entry.slug).toHaveProperty('values');
      if (!('values' in actual)) continue;
      expect(actual.values).toHaveLength(entry.example.length);
      entry.example.forEach((expected, i) => {
        const error = Math.abs(actual.values[i] - expected);
        expect(error, `${entry.slug}, output ${i}`).toBeLessThanOrEqual(Math.abs(expected) * 1e-12);
      });
    }
  });

  it('converts selected units before enforcing RF domain limits', () => {
    expect(runCatalog(tool('watts-to-dbm'), [{ value: 1, unit: 'mW' }])).toEqual({ values: [0] });
    expect(runCatalog(tool('watts-to-dbm'), [{ value: 0, unit: 'mW' }])).toMatchObject({ field: 0 });
    expect(runCatalog(tool('return-loss'), [{ value: 0, unit: 'ratio' }])).toMatchObject({ field: 0 });
    const carrier = { value: 299.792458, unit: 'MHz' };
    const actual = runCatalog(tool('doppler-frequency'), [carrier, { value: 108, unit: 'km/h' }]);
    expect(actual).toHaveProperty('values');
    if ('values' in actual) expect(actual.values[0]).toBeCloseTo(30, 12);
    expect(runCatalog(tool('doppler-frequency'), [carrier, { value: 3e5, unit: 'm/s' }])).toMatchObject({ field: 1 });
  });
});
