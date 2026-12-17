import type { CatalogTool } from './types';

type Field = CatalogTool['fields'][number];
const voltageUnits = [{ symbol: 'V', factor: 1 }, { symbol: 'mV', factor: 1e-3 }, { symbol: 'kV', factor: 1e3 }];
const currentUnits = [{ symbol: 'A', factor: 1 }, { symbol: 'mA', factor: 1e-3 }, { symbol: 'µA', factor: 1e-6 }];
const resistanceUnits = [{ symbol: 'Ω', factor: 1 }, { symbol: 'mΩ', factor: 1e-3 }, { symbol: 'kΩ', factor: 1e3 }, { symbol: 'MΩ', factor: 1e6 }];
const voltage = (value: number, exclusiveMin = false): Field => ({ label: 'Voltage', unit: 'V', value, min: 0, exclusiveMin, units: voltageUnits });
const current = (value: number): Field => ({ label: 'Current', unit: 'A', value, min: 0, units: currentUnits });
const resistance = (label: string, value: number): Field => ({ label, unit: 'Ω', value, min: 0, exclusiveMin: true, units: resistanceUnits });

const openStax = (chapter: string, title: string): CatalogTool['reference'] => ({
  title: `OpenStax — ${title}`,
  url: `https://openstax.org/books/university-physics-volume-2/pages/${chapter}`,
});
const acReference = openStax('15-4-power-in-an-ac-circuit', 'Power in an AC Circuit');
const powerTriangleReference = {
  title: 'Schneider Electric — Definition of Reactive Power',
  url: 'https://www.electrical-installation.org/enwiki/Definition_of_reactive_power',
};
const powerUnits = [{ symbol: 'W', factor: 1 }, { symbol: 'mW', factor: 1e-3 }, { symbol: 'kW', factor: 1e3 }];
const realPower = (value: number): Field => ({ label: 'Real power', unit: 'W', value, min: 0, units: powerUnits });
const powerFactor = (value: number, exclusiveMin = false): Field => ({ label: 'Power factor', unit: '', value, min: 0, exclusiveMin, max: 1 });
const singlePhase = 'For single-phase sinusoidal AC, enter RMS voltage and current and the load power factor. For steady DC, use ordinary voltage and current and set power factor to 1.';

const capacitanceUnits = [{ symbol: 'µF', factor: 1e-6 }, { symbol: 'nF', factor: 1e-9 }, { symbol: 'pF', factor: 1e-12 }, { symbol: 'F', factor: 1 }];
const inductanceUnits = [{ symbol: 'mH', factor: 1e-3 }, { symbol: 'µH', factor: 1e-6 }, { symbol: 'H', factor: 1 }];

function reciprocalSum(a: number, b: number): number {
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  // Equivalent to 1 / (1/a + 1/b), without overflowing the product or reciprocals.
  return lo / (1 + lo / hi);
}

export const electrical: readonly CatalogTool[] = [
  // The existing Ohm’s-law workbench already solves for voltage, current and resistance.
  {
    slug: 'voltage-drop', category: 'electrical', title: 'DC Voltage Drop and Cable Resistance Calculator',
    description: 'Calculate ideal DC conductor resistance and voltage drop from resistivity, path length, area, and current.',
    keywords: ['cable resistance', 'wire resistance', 'loop resistance', 'I × R'],
    fields: [
      { label: 'Conductor resistivity', unit: 'nΩ·m', value: 20, min: 0, exclusiveMin: true, units: [{ symbol: 'nΩ·m', factor: 1e-9 }, { symbol: 'Ω·m', factor: 1 }] },
      { label: 'Total conductor path length', unit: 'm', value: 20, min: 0, units: [{ symbol: 'm', factor: 1 }, { symbol: 'ft', factor: 0.3048 }] },
      { label: 'Conductor cross-sectional area', unit: 'mm²', value: 2, min: 0, exclusiveMin: true, units: [{ symbol: 'mm²', factor: 1e-6 }, { symbol: 'm²', factor: 1 }] },
      current(5),
    ],
    outputs: [
      { label: 'Cable resistance', unit: 'Ω', formula: 'R = ρ × L / A' },
      { label: 'Voltage drop', unit: 'V', formula: 'ΔV = I × R' },
    ],
    solve: ([rho, length, area, i]) => {
      const r = (rho * length) / area;
      return [r, i * r];
    },
    example: [0.2, 1],
    assumptions: 'Ideal uniform conductor at fixed temperature. Enter the combined outgoing and return lengths to model a two-wire loop with identical conductors, or enter one length for that conductor alone. Excludes contacts, self-heating and AC effects; not for cable sizing, installation or code compliance.',
    reference: openStax('9-3-resistivity-and-resistance', 'Resistivity and Resistance'),
  },
  {
    slug: 'amps-to-watts', category: 'electrical', title: 'Amps to Watts (Electrical Power) Calculator',
    description: 'Convert current to real electrical power for a steady DC or single-phase AC load.',
    keywords: ['electrical power', 'active power', 'A to W', 'single phase'],
    fields: [voltage(120), current(5), powerFactor(1)],
    outputs: [{ label: 'Real power', unit: 'W', formula: 'P = V × I × PF' }],
    solve: ([v, i, pf]) => [v * (i * pf)], example: [600],
    assumptions: singlePhase, reference: acReference,
  },
  {
    slug: 'watts-to-amps', category: 'electrical', title: 'Watts to Amps Calculator',
    description: 'Convert real electrical power to current for a steady DC or single-phase AC load.',
    keywords: ['W to A', 'single phase'],
    fields: [realPower(600), voltage(120, true), powerFactor(1, true)],
    outputs: [{ label: 'Current', unit: 'A', formula: 'I = P / (V × PF)' }],
    solve: ([p, v, pf]) => [(p / v) / pf], example: [5],
    assumptions: `${singlePhase} Zero power factor cannot determine current from real power.`, reference: acReference,
  },
  {
    slug: 'three-phase-power', category: 'electrical', title: 'Three-Phase Real, Apparent and Reactive Power Calculator',
    description: 'Calculate total real, apparent and reactive power magnitude for a balanced three-phase AC load.',
    keywords: ['three phase', '3-phase', 'line-to-line', 'VA', 'var', 'power triangle'],
    fields: [{ ...voltage(400), label: 'Line-to-line RMS voltage' }, { ...current(10), label: 'RMS line current' }, powerFactor(0.8)],
    outputs: [
      { label: 'Real power', unit: 'W', formula: 'P = S × PF' },
      { label: 'Apparent power', unit: 'VA', formula: 'S = √3 × VLL × IL' },
      { label: 'Reactive power magnitude', unit: 'var', formula: '|Q| = S × √(1 − PF²)' },
    ],
    solve: ([v, i, pf]) => {
      const s = (v * i) * Math.sqrt(3);
      return [s * pf, s, s * Math.sqrt((1 - pf) * (1 + pf))];
    },
    example: [5542.562584, 6928.203230, 4156.921938],
    assumptions: 'Balanced sinusoidal load. Enter line-to-line voltage, not phase-to-neutral voltage. Power factor alone cannot distinguish leading from lagging current, so reactive power is reported as a magnitude.',
    reference: powerTriangleReference,
  },
  {
    slug: 'power-factor', category: 'electrical', title: 'Power Factor and Apparent Power Calculator',
    description: 'Find power factor and apparent power from real power and signed reactive power.',
    keywords: ['displacement power factor', 'power triangle', 'VA', 'var'],
    fields: [realPower(800), { label: 'Reactive power', unit: 'var', value: 600, units: [{ symbol: 'var', factor: 1 }, { symbol: 'kvar', factor: 1e3 }] }],
    outputs: [
      { label: 'Power factor', unit: '', formula: 'PF = P / S' },
      { label: 'Apparent power', unit: 'VA', formula: 'S = √(P² + Q²)' },
    ],
    solve: ([p, q]) => {
      const s = Math.hypot(p, q);
      return s === 0 ? 'Power factor is undefined when real and reactive power are both zero.' : [p / s, s];
    },
    example: [0.8, 1000],
    assumptions: 'Sinusoidal single-phase AC or a balanced sinusoidal three-phase load with total powers. Real power is nonnegative. Positive reactive power is inductive; negative reactive power is capacitive. Harmonic distortion is not modeled.',
    reference: powerTriangleReference,
  },
  {
    slug: 'transformer-turns-ratio', category: 'electrical', title: 'Transformer Turns Ratio Calculator',
    description: 'Calculate a transformer’s secondary-to-primary turns ratio and ideal secondary RMS voltage.',
    keywords: ['step-up', 'step-down', 'winding ratio', 'voltage ratio'],
    fields: [
      { ...voltage(24), label: 'Primary RMS voltage' },
      { label: 'Primary winding turns', unit: 'turns', value: 200, min: 1, integer: true },
      { label: 'Secondary winding turns', unit: 'turns', value: 100, min: 1, integer: true },
    ],
    outputs: [
      { label: 'Turns ratio (secondary ÷ primary)', unit: '', formula: 'n = Ns / Np' },
      { label: 'Secondary RMS voltage', unit: 'V', formula: 'Vs = Vp × n' },
    ],
    solve: ([v, np, ns]) => {
      const n = ns / np;
      return [n, v * n];
    },
    example: [0.5, 12],
    assumptions: 'Ideal AC transformer with no winding losses, leakage flux or core saturation. This is a ratio calculation, not a transformer design or equipment rating.',
    reference: openStax('15-6-transformers', 'Transformers'),
  },
  {
    slug: 'rms-voltage', category: 'electrical', title: 'Sine Wave RMS Voltage Calculator',
    description: 'Convert the peak amplitude of a zero-offset sine wave to RMS voltage.',
    keywords: ['peak to RMS', 'root mean square voltage', 'AC voltage'],
    fields: [{ ...voltage(10), label: 'Peak voltage (not peak-to-peak)' }],
    outputs: [{ label: 'RMS voltage', unit: 'V', formula: 'Vrms = Vpeak / √2' }],
    solve: ([peak]) => [peak / Math.SQRT2], example: [7.071067812],
    assumptions: 'Pure sinusoidal waveform with zero DC offset. Do not enter peak-to-peak voltage; halve that reading first.',
    reference: openStax('15-2-simple-ac-circuits', 'Simple AC Circuits'),
  },
  {
    slug: 'electrical-energy-cost', category: 'electrical', title: 'Electrical Energy Consumption and Electricity Cost Calculator',
    description: 'Calculate energy use in kilowatt-hours and its cost at a flat electricity rate.',
    keywords: ['electricity bill', 'energy use', 'energy cost', 'kWh', 'power consumption'],
    fields: [
      { ...realPower(750), label: 'Average real power' },
      { label: 'Operating time', unit: 'h', value: 2, min: 0, units: [{ symbol: 'h', factor: 3600 }, { symbol: 'min', factor: 60 }, { symbol: 's', factor: 1 }] },
      { label: 'Electricity rate', unit: 'USD/kWh', value: 0.20, min: 0 },
    ],
    outputs: [
      { label: 'Electrical energy', unit: 'kWh', formula: 'E (kWh) = P (kW) × t (h)' },
      { label: 'Energy cost', unit: 'USD', formula: 'Cost = E (kWh) × rate (USD/kWh)' },
    ],
    solve: ([p, seconds, rate]) => {
      const energy = (p / 1000) * (seconds / 3600);
      return [energy, energy * rate];
    },
    example: [1.5, 0.30],
    assumptions: 'Enter the average real power over the operating time and your own flat rate in US dollars. The example rate is illustrative. Excludes fixed fees, taxes, demand charges and time-of-use pricing.',
    reference: openStax('9-5-electrical-energy-and-power', 'Electrical Energy and Power'),
  },
  {
    slug: 'resistors-series-parallel', category: 'electrical', title: 'Series and Parallel Resistors Calculator',
    description: 'Compare the equivalent resistance of two resistors in series or in parallel.',
    keywords: ['resistors in series', 'resistors in parallel', 'equivalent resistance'],
    fields: [resistance('Resistance R1', 600), resistance('Resistance R2', 300)],
    outputs: [
      { label: 'Series resistance', unit: 'Ω', formula: 'Rs = R1 + R2' },
      { label: 'Parallel resistance', unit: 'Ω', formula: 'Rp = 1 / (1/R1 + 1/R2)' },
    ],
    solve: ([a, b]) => [a + b, reciprocalSum(a, b)], example: [900, 200],
    assumptions: 'Two ideal, positive, constant resistances. Excludes leads and any other paths.',
    reference: openStax('10-2-resistors-in-series-and-parallel', 'Resistors in Series and Parallel'),
  },
  {
    slug: 'capacitors-series-parallel', category: 'electrical', title: 'Series and Parallel Capacitors Calculator',
    description: 'Compare the equivalent capacitance of two capacitors in series or in parallel.',
    keywords: ['capacitors in series', 'capacitors in parallel', 'equivalent capacitance'],
    fields: [
      { label: 'Capacitance C1', unit: 'µF', value: 6, min: 0, exclusiveMin: true, units: capacitanceUnits },
      { label: 'Capacitance C2', unit: 'µF', value: 3, min: 0, exclusiveMin: true, units: capacitanceUnits },
    ],
    outputs: [
      { label: 'Series capacitance', unit: 'F', formula: 'Cs = 1 / (1/C1 + 1/C2)' },
      { label: 'Parallel capacitance', unit: 'F', formula: 'Cp = C1 + C2' },
    ],
    solve: ([a, b]) => [reciprocalSum(a, b), a + b], example: [2e-6, 9e-6],
    assumptions: 'Two ideal, positive, constant capacitances. Excludes leakage, equivalent series resistance, and voltage-rating or balancing considerations.',
    reference: openStax('8-2-capacitors-in-series-and-in-parallel', 'Capacitors in Series and in Parallel'),
  },
  {
    slug: 'inductors-series-parallel', category: 'electrical', title: 'Series and Parallel Inductors Calculator',
    description: 'Compare the equivalent inductance of two uncoupled inductors in series or in parallel.',
    keywords: ['inductors in series', 'inductors in parallel', 'equivalent inductance'],
    fields: [
      { label: 'Inductance L1', unit: 'mH', value: 6, min: 0, exclusiveMin: true, units: inductanceUnits },
      { label: 'Inductance L2', unit: 'mH', value: 3, min: 0, exclusiveMin: true, units: inductanceUnits },
    ],
    outputs: [
      { label: 'Series inductance', unit: 'H', formula: 'Ls = L1 + L2' },
      { label: 'Parallel inductance', unit: 'H', formula: 'Lp = 1 / (1/L1 + 1/L2)' },
    ],
    solve: ([a, b]) => [a + b, reciprocalSum(a, b)], example: [0.009, 0.002],
    assumptions: 'Two ideal linear inductors with positive inductance and no mutual coupling, winding resistance, or core saturation.',
    reference: { title: 'All About Circuits — Series and Parallel Inductors', url: 'https://www.allaboutcircuits.com/TEXTBOOK/direct-current/chpt-15/series-and-parallel-inductors' },
  },
  {
    slug: 'wire-size-awg', category: 'electrical', title: 'AWG Wire Diameter and Area Calculator',
    description: 'Convert an AWG gauge number to conductor diameter, cross-sectional area, and annealed copper resistance per 1000 ft at 20 °C.',
    keywords: ['AWG', 'wire gauge', 'wire diameter', 'cross-sectional area', 'copper resistance'],
    fields: [{ label: 'AWG gauge number (0000 = −3)', unit: 'AWG', value: 12, min: -3, max: 40, integer: true }],
    outputs: [
      { label: 'Conductor diameter', unit: 'mm', formula: 'd = 0.127 × 92^((36 − n)/39) mm' },
      { label: 'Conductor diameter', unit: 'in', formula: 'd = 0.005 × 92^((36 − n)/39) in' },
      { label: 'Cross-sectional area', unit: 'mm²', formula: 'A = π d² / 4' },
      { label: 'Copper resistance', unit: 'Ω/1000 ft', formula: 'R = ρ_Cu × 304.8 m / A, ρ_Cu = 1.7241×10⁻⁸ Ω·m' },
    ],
    solve: ([n]) => {
      const dIn = 0.005 * Math.pow(92, (36 - n) / 39);
      const dMm = dIn * 25.4;
      const areaMm2 = Math.PI * dMm * dMm / 4;
      return [dMm, dIn, areaMm2, 1.7241e-8 * 304.8 / (areaMm2 * 1e-6)];
    },
    example: [2.0525253884939474, 0.08080808616117904, 3.3087728761114747, 1.5882192573386393],
    assumptions: 'Geometric AWG scale for solid, round conductors: gauge 36 is 0.005 in and each step changes diameter by 92^(1/39). Resistance is for annealed copper at 20 °C using ρ = 1.7241×10⁻⁸ Ω·m, for the conductor only. Excludes stranding, insulation, temperature rise, skin effect, and ampacity — not a wire-sizing or code-compliance tool.',
    reference: { title: 'The Engineering ToolBox — AWG Wire Gauge Chart', url: 'https://www.engineeringtoolbox.com/awg-wire-gauge-d_731.html' },
  },
] satisfies readonly CatalogTool[];
