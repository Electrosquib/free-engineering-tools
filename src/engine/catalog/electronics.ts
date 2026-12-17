import type { CatalogTool } from './types';

type Field = CatalogTool['fields'][number];
const ohms = [{ symbol: 'Ω', factor: 1 }, { symbol: 'kΩ', factor: 1e3 }, { symbol: 'MΩ', factor: 1e6 }];
const amps = [{ symbol: 'A', factor: 1 }, { symbol: 'mA', factor: 1e-3 }];
const volts = [{ symbol: 'V', factor: 1 }, { symbol: 'mV', factor: 1e-3 }];
const positive = { min: 0, exclusiveMin: true } as const;
const resistance = (value: number, label = 'Resistance'): Field => ({ label, unit: 'Ω', value, units: ohms, ...positive });
const voltage = (value: number, label: string): Field => ({ label, unit: 'V', value, units: volts, ...positive });
const capacitance = (value: number): Field => ({ label: 'Capacitance', unit: 'F', value, ...positive,
  units: [{ symbol: 'F', factor: 1 }, { symbol: 'mF', factor: 1e-3 }, { symbol: 'µF', factor: 1e-6 }, { symbol: 'nF', factor: 1e-9 }, { symbol: 'pF', factor: 1e-12 }] });
const inductance = (value: number): Field => ({ label: 'Inductance', unit: 'H', value, ...positive,
  units: [{ symbol: 'H', factor: 1 }, { symbol: 'mH', factor: 1e-3 }, { symbol: 'µH', factor: 1e-6 }, { symbol: 'nH', factor: 1e-9 }] });
const frequency = (value: number, allowDc = false): Field => ({ label: 'Signal frequency', unit: 'Hz', value,
  min: 0, exclusiveMin: !allowDc, units: [{ symbol: 'Hz', factor: 1 }, { symbol: 'kHz', factor: 1e3 }, { symbol: 'MHz', factor: 1e6 }] });
const twoPi = 2 * Math.PI;
const lcFrequency = (l: number, c: number) => 1 / (twoPi * Math.sqrt(l) * Math.sqrt(c));
const timeTo90 = { label: 'Time to 90% of step', unit: 's', formula: 't₉₀ = τ ln(10)' };
const filterReference = { title: 'Harvey Mudd College — First-order system as a filter', url: 'https://pages.hmc.edu/ruye/e84/lectures/ch3/node17.html' };
const converterBits = { label: 'Resolution', unit: 'bits', value: 12, min: 1, max: 32, integer: true };
const opAmpAssumptions = 'Ideal negative-feedback op amp in its linear range. Ignores offset, finite bandwidth, and clipping at the supply rails.';
const lsb = { label: 'LSB step', unit: 'V', formula: 'Δ = Vspan / 2ᴺ' };
const codes = { label: 'Distinct codes', unit: '', formula: 'M = 2ᴺ' };
const timerReference = { title: 'Texas Instruments — NE555 Precision Timers', url: 'https://www.ti.com/lit/ds/symlink/ne555.pdf' };

export const electronics: readonly CatalogTool[] = [
  {
    slug: 'led-resistor', title: 'LED Resistor Calculator', category: 'electronics',
    description: 'Size a current-limiting resistor for one or more identical LEDs in series.',
    fields: [voltage(9, 'Supply voltage'), voltage(2, 'Forward voltage per LED'),
      { label: 'Number of LEDs', unit: '', value: 2, min: 1, integer: true },
      { label: 'Target LED current', unit: 'A', value: 0.02, units: amps, ...positive }],
    outputs: [{ label: 'Series resistance', unit: 'Ω', formula: 'R = (Vₛ − nV𝒻) / I' },
      { label: 'Resistor dissipation', unit: 'W', formula: 'P = I(Vₛ − nV𝒻)' }],
    solve: ([supply, forward, count, current]) => {
      const headroom = supply - count * forward;
      return headroom > 0 ? [headroom / current, headroom * current]
        : 'Supply voltage must exceed the total forward voltage of the LEDs.';
    },
    example: [250, 0.1],
    assumptions: 'Use the forward voltage at the target current. Ignores driver voltage drop; check supply and LED tolerances and derate resistor power.',
    reference: { title: 'Analog Devices — Driving LEDs with Open Drain Port Expander Outputs', url: 'https://www.analog.com/en/resources/technical-articles/driving-leds-with-open-drain-port-expander-outputs.html' },
  },
  {
    slug: 'rc-high-pass-filter', title: 'RC High-Pass Filter Calculator', category: 'electronics',
    description: 'Find the cutoff frequency and voltage gain of a first-order series RC high-pass filter.',
    fields: [resistance(1000), capacitance(100e-9), frequency(1000)],
    outputs: [{ label: 'Cutoff frequency', unit: 'Hz', formula: 'f꜀ = 1 / (2πRC)' },
      { label: 'Gain magnitude', unit: 'V/V', formula: '|H| = x / √(1 + x²), x = f / f꜀' },
      { label: 'Gain', unit: 'dB', formula: 'G = 20 log₁₀(|H|)' }],
    solve: ([r, c, f]) => {
      const cutoff = 1 / (twoPi * r * c);
      const magnitude = 1 / Math.hypot(1, cutoff / f);
      return [cutoff, magnitude, 20 * Math.log10(magnitude)];
    },
    example: [1591.549430918954, 0.532018044501408, -5.481472749042987],
    assumptions: 'Ideal unloaded circuit; output is across the resistor. DC has zero gain (−∞ dB), so enter a positive frequency.',
    reference: filterReference,
  },
  {
    slug: 'rl-filter', title: 'RL Low-Pass and High-Pass Filter Calculator', category: 'electronics',
    description: 'Find the common cutoff and the voltage gains across the resistor and inductor in a series RL filter.',
    fields: [resistance(1000), inductance(0.01), frequency(1000, true)],
    outputs: [{ label: 'Cutoff frequency', unit: 'Hz', formula: 'f꜀ = R / (2πL)' },
      { label: 'Low-pass gain across resistor', unit: 'V/V', formula: '|Hᵣ| = 1 / √(1 + x²), x = f / f꜀' },
      { label: 'High-pass gain across inductor', unit: 'V/V', formula: '|Hₗ| = x / √(1 + x²), x = f / f꜀' }],
    solve: ([r, l, f]) => {
      const cutoff = (r / l) / twoPi;
      return [cutoff, 1 / Math.hypot(1, f / cutoff), f === 0 ? 0 : 1 / Math.hypot(1, cutoff / f)];
    },
    example: [15915.494309189533, 0.9980319045036448, 0.06270819398473762],
    assumptions: 'Ideal series resistor and inductor, zero source impedance and no output loading. Ignores winding resistance and parasitics.',
    reference: filterReference,
  },
  {
    slug: 'lc-resonance', title: 'LC Resonance Calculator', category: 'electronics',
    description: 'Calculate the ideal resonant frequency of an inductor and capacitor.',
    fields: [inductance(0.01), capacitance(1e-6)],
    outputs: [{ label: 'Resonant frequency', unit: 'Hz', formula: 'f₀ = 1 / (2π√(LC))' }],
    solve: ([l, c]) => [lcFrequency(l, c)],
    example: [1591.5494309189535],
    assumptions: 'Lossless, linear components. Neglects load impedance and component parasitics.',
    reference: { title: 'OpenStax — Oscillations in an LC Circuit', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-5-oscillations-in-an-lc-circuit' },
  },
  {
    slug: 'rlc-resonance', title: 'Series RLC Resonance Calculator', category: 'electronics',
    description: 'Calculate the driven series RLC current resonance, quality factor, and half-power bandwidth.',
    fields: [resistance(100, 'Total series resistance'), inductance(0.01), capacitance(1e-6)],
    outputs: [{ label: 'Resonant frequency', unit: 'Hz', formula: 'f₀ = 1 / (2π√(LC))' },
      { label: 'Quality factor', unit: '', formula: 'Q = √(L/C) / R' },
      { label: 'Half-power bandwidth', unit: 'Hz', formula: 'Δf = R / (2πL)' }],
    solve: ([r, l, c]) => [lcFrequency(l, c), (Math.sqrt(l) / Math.sqrt(c)) / r, (r / l) / twoPi],
    example: [1591.5494309189535, 1, 1591.5494309189532],
    assumptions: 'Driven series circuit with linear components. Include source and winding series resistance as applicable. This is not the damped free-oscillation frequency.',
    reference: { title: 'OpenStax — Resonance in an AC Circuit', url: 'https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit' },
  },
  {
    slug: 'rc-time-constant', title: 'RC Time Constant Calculator', category: 'electronics',
    description: 'Calculate the RC time constant and the time for capacitor voltage to reach 90% of a step.',
    fields: [resistance(1000, 'Resistance seen by capacitor'), capacitance(100e-9)],
    outputs: [{ label: 'Time constant', unit: 's', formula: 'τ = RC' }, timeTo90],
    solve: ([r, c]) => [r * c, r * c * Math.LN10],
    example: [0.0001, 0.00023025850929940457],
    assumptions: 'First-order circuit with constant R and C. The 90% time measures the change from the initial voltage toward steady state.',
    reference: { title: 'OpenStax — RC Circuits', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits' },
  },
  {
    slug: 'rl-time-constant', title: 'RL Time Constant Calculator', category: 'electronics',
    description: 'Calculate the RL time constant and the time for inductor current to reach 90% of a step.',
    fields: [resistance(1000, 'Total series resistance'), inductance(0.01)],
    outputs: [{ label: 'Time constant', unit: 's', formula: 'τ = L/R' }, timeTo90],
    solve: ([r, l]) => [l / r, (l / r) * Math.LN10],
    example: [0.00001, 0.00002302585092994046],
    assumptions: 'First-order series circuit with constant L and R. Include the winding resistance in total resistance. The 90% time is for the change toward steady state.',
    reference: { title: 'OpenStax — RL Circuits', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits' },
  },
  {
    slug: 'inverting-op-amp-gain', title: 'Inverting Op-Amp Gain Calculator', category: 'electronics',
    description: 'Find the signed voltage gain of an inverting op-amp circuit.',
    fields: [resistance(1000, 'Input resistance'), resistance(10000, 'Feedback resistance')],
    outputs: [{ label: 'Voltage gain', unit: 'V/V', formula: 'Aᵥ = −Rꜰ / Rᵢₙ' }],
    solve: ([input, feedback]) => [-feedback / input],
    example: [-10], assumptions: opAmpAssumptions,
    reference: { title: 'Texas Instruments — Inverting Amplifier Circuit', url: 'https://www.ti.com/lit/an/sboa270c/sboa270c.pdf' },
  },
  {
    slug: 'non-inverting-op-amp-gain', title: 'Non-Inverting Op-Amp Gain Calculator', category: 'electronics',
    description: 'Find the voltage gain of a non-inverting op amp, including the unity-gain case.',
    fields: [resistance(1000, 'Resistance to ground'), { ...resistance(10000, 'Feedback resistance'), exclusiveMin: false }],
    outputs: [{ label: 'Voltage gain', unit: 'V/V', formula: 'Aᵥ = 1 + Rꜰ / Rɢ' }],
    solve: ([ground, feedback]) => [1 + feedback / ground],
    example: [11], assumptions: opAmpAssumptions,
    reference: { title: 'Texas Instruments — Non-Inverting Amplifier Circuit', url: 'https://www.ti.com/lit/an/sboa271a/sboa271a.pdf' },
  },
  {
    slug: 'differential-amplifier-gain', title: 'Differential Amplifier Gain Calculator', category: 'electronics',
    description: 'Calculate differential gain and output voltage for a matched four-resistor difference amplifier.',
    fields: [resistance(1000, 'Matched input resistors'), resistance(10000, 'Matched feedback and ground resistors'),
      { label: 'Non-inverting source voltage', unit: 'V', value: 0.125, units: volts },
      { label: 'Inverting source voltage', unit: 'V', value: 0.025, units: volts }],
    outputs: [{ label: 'Differential gain', unit: 'V/V', formula: 'A𝒹 = R₂ / R₁' },
      { label: 'Output voltage', unit: 'V', formula: 'Vₒ = A𝒹(V₊ − V₋)' }],
    solve: ([r1, r2, plus, minus]) => [r2 / r1, (r2 / r1) * (plus - minus)],
    example: [10, 1],
    assumptions: `${opAmpAssumptions} Both resistor ratios must match; the non-inverting divider is referenced to ground.`,
    reference: { title: 'Texas Instruments — Difference Amplifier Circuit', url: 'https://www.ti.com/lit/an/sboa274a/sboa274a.pdf' },
  },
  {
    slug: 'adc-resolution', title: 'ADC Resolution Calculator', category: 'electronics',
    description: 'Calculate an ideal ADC’s code count, input bin width, and highest unsigned code.',
    fields: [converterBits, voltage(4.096, 'Full-scale input span')],
    outputs: [codes, lsb, { label: 'Highest unsigned code', unit: '', formula: 'kₘₐₓ = 2ᴺ − 1' }],
    solve: ([bits, span]) => {
      const levels = 2 ** bits;
      return [levels, span / levels, levels - 1];
    },
    example: [4096, 0.001, 4095],
    assumptions: 'Ideal uniform quantizer. Enter the total input range (maximum minus minimum), not the peak magnitude of a bipolar range.',
    reference: { title: 'Analog Devices — Defining and Testing Dynamic Parameters in High-Speed ADCs', url: 'https://www.analog.com/en/resources/technical-articles/defining-and-testing-dynamic-parameters-in-highspeed-adcs-part-1.html' },
  },
  {
    slug: 'dac-resolution', title: 'DAC Resolution Calculator', category: 'electronics',
    description: 'Calculate the LSB step and highest output voltage of an ideal unipolar DAC.',
    fields: [converterBits, voltage(4.096, 'Nominal output span')],
    outputs: [codes, lsb, { label: 'Highest code output voltage', unit: 'V', formula: 'Vₘₐₓ = Vspan(1 − 2⁻ᴺ)' }],
    solve: ([bits, span]) => {
      const levels = 2 ** bits;
      return [levels, span / levels, span * (1 - 1 / levels)];
    },
    example: [4096, 0.001, 4.095],
    assumptions: 'Zero-based straight-binary ideal transfer. The nominal span is one LSB above the top code; use the device’s transfer equation for other architectures.',
    reference: { title: 'Texas Instruments — DAC80501 Transfer Function', url: 'https://www.ti.com/lit/ds/symlink/dac80501.pdf' },
  },
  {
    slug: 'adc-quantization-noise', title: 'ADC Quantization Noise Calculator', category: 'electronics',
    description: 'Estimate ideal RMS quantization noise and SNR for a full-scale sine wave.',
    fields: [converterBits, voltage(4.096, 'Full-scale input span')],
    outputs: [{ label: 'RMS quantization noise', unit: 'V', formula: 'Vᵣₘₛ = Vspan / (2ᴺ√12)' },
      { label: 'Full-scale sine SNR', unit: 'dB', formula: 'SNR = 20 log₁₀(2ᴺ√(3/2))' }],
    solve: ([bits, span]) => {
      const levels = 2 ** bits;
      return [span / (levels * Math.sqrt(12)), 20 * Math.log10(levels * Math.sqrt(1.5))];
    },
    example: [0.0002886751345948129, 74.0081115499123],
    assumptions: 'Uniform quantization error model; approximate when the signal spans many codes. Full-scale sine, quantization noise only, measured over the full Nyquist band.',
    reference: { title: 'Analog Devices MT-001 — Ideal ADC Quantization Noise', url: 'https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf' },
  },
  {
    slug: '555-timer-astable', title: '555 Timer Astable Calculator', category: 'electronics',
    description: 'Find the frequency, timing intervals, and duty cycle of a standard two-resistor 555 oscillator.',
    fields: [resistance(1000, 'Supply-to-discharge resistance (Rₐ)'), resistance(2000, 'Discharge-to-capacitor resistance (Rᵦ)'), capacitance(1e-6)],
    outputs: [{ label: 'Output high time', unit: 's', formula: 'tₕ = ln(2)(Rₐ + Rᵦ)C' },
      { label: 'Output low time', unit: 's', formula: 'tₗ = ln(2)RᵦC' },
      { label: 'Oscillation frequency', unit: 'Hz', formula: 'f = 1 / (tₕ + tₗ)' },
      { label: 'High duty cycle', unit: '%', formula: 'D = 100tₕ / (tₕ + tₗ)' }],
    solve: ([ra, rb, c]) => {
      const high = Math.LN2 * (ra * c + rb * c);
      const low = Math.LN2 * rb * c;
      const period = high + low;
      return [high, low, 1 / period, 100 * (high / period)];
    },
    example: [0.002079441541679836, 0.0013862943611198904, 288.5390081777927, 60],
    assumptions: 'Standard astable connection without a steering diode. Assumes thresholds at one-third and two-thirds of the supply. Check the specific timer’s component limits.',
    reference: timerReference,
  },
  {
    slug: '555-timer-monostable', title: '555 Timer Monostable Calculator', category: 'electronics',
    description: 'Find the output pulse duration of a standard one-shot 555 timer.',
    fields: [resistance(10000, 'Timing resistance'), capacitance(1e-6)],
    outputs: [{ label: 'Output pulse width', unit: 's', formula: 't = ln(3)RC ≈ 1.1RC' }],
    solve: ([r, c]) => [Math.log(3) * (r * c)],
    example: [0.010986122886681098],
    assumptions: 'Timing capacitor starts discharged and charges to two-thirds of the supply. The trigger pulse ends before the calculated timeout. Check the specific timer’s component limits.',
    reference: timerReference,
  },
  {
    slug: 'capacitor-energy', title: 'Capacitor Energy Calculator', category: 'electronics',
    description: 'Calculate the electric field energy stored by a charged capacitor.',
    fields: [capacitance(470e-6), { label: 'Voltage across capacitor', unit: 'V', value: 12, units: volts }],
    outputs: [{ label: 'Stored energy', unit: 'J', formula: 'E = ½CV²' }],
    solve: ([c, v]) => [0.5 * c * v * v],
    example: [0.03384],
    assumptions: 'Linear capacitor with constant capacitance. Signed voltage is mathematical only; observe the component’s polarity and voltage ratings.',
    reference: { title: 'OpenStax — Energy Stored in a Capacitor', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor' },
  },
  {
    slug: 'inductor-energy', title: 'Inductor Energy Calculator', category: 'electronics',
    description: 'Calculate the magnetic field energy stored by an inductor carrying current.',
    fields: [inductance(0.01), { label: 'Current through inductor', unit: 'A', value: 2, units: amps }],
    outputs: [{ label: 'Stored energy', unit: 'J', formula: 'E = ½LI²' }],
    solve: ([l, i]) => [0.5 * l * i * i],
    example: [0.02],
    assumptions: 'Linear inductor with constant inductance. Ignores magnetic saturation, core losses and winding loss.',
    reference: { title: 'OpenStax — Energy in a Magnetic Field', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-3-energy-in-a-magnetic-field' },
  },
  {
    slug: 'mosfet-conduction-loss', title: 'MOSFET Conduction Loss Calculator', category: 'electronics',
    description: 'Estimate cycle-averaged MOSFET channel loss from on-state RMS current, on-resistance and duty cycle.',
    fields: [{ label: 'RMS drain current during on-time', unit: 'A', value: 10, units: amps, min: 0 },
      { ...resistance(0.01, 'Drain-source on-resistance'), units: [...ohms, { symbol: 'mΩ', factor: 1e-3 }] },
      { label: 'On-time duty cycle', unit: '%', value: 50, min: 0, max: 100 }],
    outputs: [{ label: 'Average conduction loss', unit: 'W', formula: 'P = Iₒₙ,ᵣₘₛ² RDS(on) × D / 100' }],
    solve: ([current, onResistance, duty]) => [duty === 0 ? 0 : (duty / 100) * onResistance * current * current],
    example: [0.5],
    assumptions: 'Use on-resistance at the intended junction temperature and gate voltage. Enter RMS current over on-time only. Excludes switching, gate-drive, and body-diode losses.',
    reference: { title: 'Texas Instruments — Power Loss Calculation for Synchronous Buck Converters', url: 'https://www.ti.com/lit/slpa009' },
  },
  {
    slug: 'wheatstone-bridge', title: 'Wheatstone Bridge Balance Calculator', category: 'electronics',
    description: 'Find the unknown fourth-arm resistance that balances a four-resistor Wheatstone bridge from the other three arms.',
    fields: [
      resistance(1000, 'Arm resistance R₁'), resistance(2000, 'Arm resistance R₂'), resistance(1000, 'Arm resistance R₃'),
    ],
    outputs: [
      { label: 'Balanced unknown resistance Rₓ (R₄)', unit: 'Ω', formula: 'Rₓ = R₂ × R₃ / R₁' },
      { label: 'Resistance ratio', unit: '', formula: 'Ratio = R₂ / R₁' },
    ],
    solve: ([r1, r2, r3]) => [r2 * r3 / r1, r2 / r1],
    example: [2000, 2],
    assumptions: 'Arms are numbered around the bridge so that R₁ and R₂ form one divider and R₃ and Rₓ the other; balance holds when R₁/R₂ = R₃/Rₓ. Assumes ideal linear resistors and a detector of infinite impedance at balance. This is the balance condition only: it does not analyse sensitivity, excitation, or self-heating.',
    reference: { title: 'OpenStax — College Physics 2e: Null Measurements', url: 'https://openstax.org/books/college-physics-2e/pages/21-5-null-measurements' },
    keywords: ['bridge', 'strain gauge', 'null balance', 'unknown resistance', 'four-resistor bridge'],
  },
];
