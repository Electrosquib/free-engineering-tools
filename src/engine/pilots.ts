import { categories } from '../categories/index';
import type { CalculatorInput, CalculatorSpec } from './schema';
import type { PilotId } from './pilot-math';

type Reference = { title: string; url: string };
export type Pilot = CalculatorSpec & {
  functionId: PilotId;
  outputUnits: string[];
  example: string;
  assumptions: string;
  reference: Reference;
};

const field = (label: string, symbol: string, siBase: string, factor: number, defaultValue: number): CalculatorInput =>
  ({ label, unit: { symbol, siBase, factor }, defaultValue });

const define = (data: Pick<Pilot, 'functionId' | 'title' | 'description' | 'keywords' | 'inputs' | 'outputs' | 'outputUnits' | 'example' | 'assumptions' | 'reference' | 'layout'>,
  category: string, expected: number): Pilot => ({
  ...data, id: data.functionId, slug: data.functionId,
  category: categories.find(c => c.id === category)!,
  formulas: data.outputs.map(output => output.formula),
  testCases: [{ input: data.inputs, expected: { kind: 'ok', value: expected } }],
  verificationStatus: 'verified', publishStatus: 'published',
});

export const pilots: readonly Pilot[] = [
  define({
    functionId: 'voltage-divider', title: 'Voltage Divider Calculator', description: 'Calculate the unloaded output voltage of two resistors in series.',
    keywords: ['potential divider', 'voltage division', 'resistor ratio', 'V', 'kΩ'], layout: 'simple',
    inputs: [field('Supply voltage', 'V', 'V', 1, 12), field('Upper resistance', 'kΩ', 'Ω', 1e3, 2), field('Lower resistance', 'kΩ', 'Ω', 1e3, 1)],
    outputs: [{ label: 'Output voltage', formula: 'Vout = Vin × Rlower / (Rupper + Rlower)' }], outputUnits: ['V'],
    example: '12 V × 1 kΩ / (2 kΩ + 1 kΩ) = 4 V.',
    assumptions: 'The upper resistor connects to the supply, and the lower resistor connects to ground. A load on the output changes the effective lower resistance; this estimate assumes no load and an ideal supply.',
    reference: { title: 'OpenStax — Resistors in Series and Parallel', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel' },
  }, 'electronics', 4),
  define({
    functionId: 'rc-low-pass-filter', title: 'RC Low-Pass Filter Calculator', description: 'Calculate the cutoff frequency and signal gain of a first-order passive RC low-pass filter.',
    keywords: ['cutoff frequency', 'bode plot', 'attenuation', 'frequency response', 'decibels', 'kHz', 'nF'], layout: 'advanced',
    inputs: [field('Resistance', 'kΩ', 'Ω', 1e3, 1), field('Capacitance', 'nF', 'F', 1e-9, 100), field('Signal frequency', 'kHz', 'Hz', 1e3, 1)],
    outputs: [{ label: 'Cutoff frequency', formula: 'fc = 1 / (2πRC)' }, { label: 'Gain at signal frequency', formula: 'Gain = −10 log₁₀(1 + (f / fc)²)' }], outputUnits: ['Hz', 'dB'],
    example: 'For 1 kΩ and 100 nF, cutoff is about 1,591.55 Hz. A 1 kHz signal has about −1.445 dB gain.',
    assumptions: 'The output is measured across the capacitor. The model assumes an ideal voltage source, ideal components, and negligible output loading.',
    reference: { title: 'Analog Devices — A Beginner’s Guide to Filter Topologies', url: 'https://www.analog.com/en/resources/technical-articles/a-beginners-guide-to-filter-topologies.html' },
  }, 'electronics', 1591.5494309),
  define({
    functionId: 'battery-runtime', title: 'Battery Runtime Calculator', description: 'Estimate runtime from usable battery capacity and average battery current.',
    keywords: ['battery life', 'amp hours', 'discharge current', 'mAh', 'mA'], layout: 'simple',
    inputs: [field('Usable capacity', 'mAh', 'Ah', 1e-3, 2500), field('Average current', 'mA', 'A', 1e-3, 250)],
    outputs: [{ label: 'Estimated runtime', formula: 'Runtime (h) = usable capacity (mAh) / average battery current (mA)' }], outputUnits: ['h'],
    example: '2,500 mAh / 250 mA = 10 h.',
    assumptions: 'Use the capacity available before your cutoff voltage, and measure or estimate current at the battery, including converter and standby losses. Temperature, battery age, and discharge rate can change usable capacity.',
    reference: { title: 'Texas Instruments — Bluetooth Low Energy power consumption (average current and battery life)', url: 'https://www.ti.com/lit/an/swra478d/swra478d.pdf' },
  }, 'energy', 10),
  define({
    functionId: 'free-space-path-loss', title: 'Free-Space Path Loss Calculator', description: 'Estimate ideal line-of-sight RF propagation loss from frequency and distance.',
    keywords: ['FSPL', 'path attenuation', 'free space', 'telecommunications', 'dB', 'MHz', 'km'], layout: 'simple',
    inputs: [field('Frequency', 'MHz', 'Hz', 1e6, 2400), field('Distance', 'km', 'm', 1e3, 1)],
    outputs: [{ label: 'Free-space path loss', formula: 'FSPL (dB) = 20 log₁₀(4πdf / c), with d in m and f in Hz' }], outputUnits: ['dB'],
    example: 'At 2,400 MHz and 1 km, the free-space path loss is about 100.052 dB.',
    assumptions: 'This is a far-field, unobstructed free-space model with isotropic antennas. It excludes antenna gains, cable losses, atmospheric loss, reflections and obstructions. Do not interpret sub-wavelength results as real-world link predictions.',
    reference: { title: 'ITU-R P.525 — Calculation of free-space attenuation', url: 'https://www.itu.int/rec/R-REC-P.525-5-202411-I/en' },
  }, 'rf', 100.0520081),
];
