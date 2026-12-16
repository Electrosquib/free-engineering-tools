import type { CatalogTool } from './types';

type Scale = readonly [symbol: string, factor: number, offset?: number];
const nist = { title: 'NIST Guide to the SI — Conversion Factors', url: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors' };
const binary = { title: 'NIST — Prefixes for Binary Multiples', url: 'https://physics.nist.gov/cuu/Units/binary.html' };
const foot = 0.3048;

function converter(quantity: string, scales: readonly Scale[], value: number, example: number[], assumptions: string, min?: number, reference = nist, formulas?: readonly string[]): CatalogTool {
  const base = scales[0][0];
  const fmt = (n: number) => Number(n.toPrecision(6)).toString();
  return {
    slug: `${quantity.toLowerCase().replace(' ', '-')}-conversion`, title: `${quantity} Unit Converter`, category: 'conversions',
    description: `Convert ${quantity.toLowerCase()} between ${scales.map(([symbol]) => symbol).join(', ')}.`,
    fields: [{ label: `${quantity} to convert`, unit: base, value, min, units: scales.map(([symbol, factor, offset]) => ({ symbol, factor, offset })) }],
    outputs: scales.map(([unit, factor], i) => {
      const formula = formulas?.[i] ?? (unit === base
        ? `Base unit: ${base}`
        : 1 / factor >= 1 ? `1 ${base} = ${fmt(1 / factor)} ${unit}` : `1 ${unit} = ${fmt(factor)} ${base}`);
      return { label: `Equivalent in ${unit}`, unit, formula };
    }),
    solve: ([x]) => scales.map(([, factor, offset]) => (x - (offset ?? 0)) / factor), example,
    assumptions, reference,
  };
}
export const conversions = [
  converter('Length', [['m', 1], ['mm', 0.001], ['cm', 0.01], ['km', 1000], ['in', 0.0254], ['ft', foot], ['mi', 1609.344]], 1, [1, 1000, 100, .001, 39.37007874, 3.280839895, .0006213711922], 'Uses the international foot and mile, not the legacy U.S. survey units.'),
  converter('Area', [['m²', 1], ['cm²', 1e-4], ['km²', 1e6], ['ft²', foot ** 2], ['acre', 4046.8564224], ['ha', 1e4]], 100, [100, 1e6, 0.0001, 1076.39104167, .02471053815, .01], 'The acre is defined from the international foot, not the legacy U.S. survey foot.', 0,
    { title: 'NIST — Revised Unit Conversion Factors', url: 'https://www.nist.gov/pml/us-surveyfoot/revised-unit-conversion-factors' }),
  converter('Volume', [['m³', 1], ['L', 0.001], ['mL', 1e-6], ['ft³', foot ** 3], ['gal US', 0.003785411784], ['gal imp', 0.00454609]], 1, [1, 1000, 1e6, 35.31466672, 264.1720524, 219.9692483], 'U.S. gallons are liquid gallons. Imperial gallons and U.S. dry gallons are different.', 0),
  converter('Pressure', [['Pa', 1], ['kPa', 1000], ['MPa', 1e6], ['bar', 1e5], ['atm', 101325], ['psi', 4.4482216152605 / 0.0254 ** 2]], 101325, [101325, 101.325, .101325, 1.01325, 1, 14.69594878], 'Unit conversion does not change whether a pressure is gauge, absolute, or differential.'),
  converter('Temperature', [['K', 1], ['°C', 1, 273.15], ['°F', 5 / 9, 459.67 * (5 / 9)]], 273.15, [273.15, 0, 32], 'Converts temperatures, not temperature differences. Negative kelvin is outside this calculator’s ordinary thermodynamic domain.', 0, nist,
    ['K = °C + 273.15', '°C = K − 273.15', '°F = °C × 9/5 + 32']),
  converter('Energy', [['J', 1], ['kJ', 1000], ['Wh', 3600], ['kWh', 3600000], ['kcal th', 4184]], 3600, [3600, 3.6, 1, .001, .8604206501], 'Uses thermochemical kilocalories. Watt-hours measure energy; watts measure power.'),
  converter('Power', [['W', 1], ['mW', .001], ['kW', 1000], ['MW', 1e6], ['hp (mech)', 745.6998715822702]], 1000, [1000, 1e6, 1, .001, 1.3410220896], 'Uses mechanical horsepower, not metric or electrical horsepower.'),
  converter('Speed', [['m/s', 1], ['km/h', 1 / 3.6], ['mph', .44704], ['ft/s', foot], ['kn', 1852 / 3600]], 10, [10, 36, 22.36936292, 32.80839895, 19.43844492], 'A knot is one international nautical mile per hour. Speed is a nonnegative magnitude.', 0),
  converter('Frequency', [['Hz', 1], ['kHz', 1e3], ['MHz', 1e6], ['GHz', 1e9], ['THz', 1e12]], 1e6, [1e6, 1000, 1, .001, .000001], 'Uses decimal SI prefixes and reports cycles per second, not angular frequency.', 0),
  converter('Data Rate', [['bit/s', 1], ['kbit/s', 1e3], ['Mbit/s', 1e6], ['Gbit/s', 1e9], ['B/s', 8], ['MB/s', 8e6], ['MiB/s', 8388608]], 8e6, [8e6, 8000, 8, .008, 1e6, 1, .9536743164], 'One byte is eight bits. MB is decimal; MiB is binary. This converts rates, not usable throughput after overhead.', 0, binary),
] satisfies readonly CatalogTool[];
