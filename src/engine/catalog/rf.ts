import type { CatalogTool } from './types';

// Civilian communications only. Radar range, range resolution, and FMCW beat frequency
// are omitted; Doppler covers a direct one-way communications link, not reflected echoes.
const linkBudget: CatalogTool = {
  slug: 'rf-link-budget',
  title: 'RF Link Budget',
  description: 'Estimate radiated power, received power, and sensitivity margin for a point-to-point radio link.',
  category: 'rf',
  fields: [
    { label: 'Transmit power', unit: 'dBm', value: 20 },
    { label: 'Transmit antenna gain', unit: 'dBi', value: 4 },
    { label: 'Receive antenna gain', unit: 'dBi', value: 4 },
    { label: 'Path loss', unit: 'dB', value: 69, min: 0 },
    { label: 'Transmit feed loss', unit: 'dB', value: 2, min: 0 },
    { label: 'Receive feed loss', unit: 'dB', value: 2, min: 0 },
    { label: 'Receiver sensitivity', unit: 'dBm', value: -80 },
  ],
  outputs: [
    { label: 'Equivalent isotropic radiated power (EIRP)', unit: 'dBm', formula: 'EIRP = P_TX + G_TX − L_TX' },
    { label: 'Received power', unit: 'dBm', formula: 'P_RX = EIRP − L_path + G_RX − L_RX' },
    { label: 'Link margin', unit: 'dB', formula: 'Margin = P_RX − sensitivity' },
  ],
  solve: ([tx, txGain, rxGain, pathLoss, txLoss, rxLoss, sensitivity]) => {
    const eirp = tx + txGain - txLoss;
    const received = eirp - pathLoss + rxGain - rxLoss;
    return [eirp, received, received - sensitivity];
  },
  example: [22, -45, 35],
  assumptions: 'Enter losses as nonnegative values and use each antenna’s gain in the direction of the link, referenced to isotropic. Include any modeled propagation or polarization losses in path loss. The margin does not predict interference, fading, or link availability.',
  reference: {
    title: 'Analog Devices: Radio Link-Budget Calculations for ISM-RF Products',
    url: 'https://www.analog.com/en/resources/technical-articles/radio-linkbudget-calculations-for-ismrf-products.html',
  },
  keywords: ['EIRP', 'received signal strength', 'fade margin'],
};

const decibelReference = {
  title: 'ITU-R V.574-5: Use of the decibel and the neper in telecommunications, §6.1',
  url: 'https://www.itu.int/dms_pubrec/itu-r/rec/v/R-REC-V.574-5-201508-I%21%21PDF-E.pdf#page=7',
};

const c = 299_792_458;
const frequency: CatalogTool['fields'][number] = {
  label: 'Frequency', unit: 'Hz', value: 299_792_458, min: 0, exclusiveMin: true,
  units: [{ symbol: 'Hz', factor: 1 }, { symbol: 'kHz', factor: 1e3 }, { symbol: 'MHz', factor: 1e6 }, { symbol: 'GHz', factor: 1e9 }],
};
const shortening: CatalogTool['fields'][number] = {
  label: 'Length factor', unit: 'ratio', value: 0.96, min: 0, exclusiveMin: true, max: 1,
};
const wavelengthReference = {
  title: 'OpenStax University Physics: Plane Electromagnetic Waves',
  url: 'https://openstax.org/books/university-physics-volume-2/pages/16-2-plane-electromagnetic-waves',
};
const antennaReference = {
  title: 'ARRL: Transmitting and Receiving Devices — Types of Antennas',
  url: 'https://www.arrl.org/files/file/LabHandbook/RLH%20Unit%204.pdf#page=12',
};

const reflectionMagnitude = { label: 'Voltage reflection magnitude |Γ|', unit: 'ratio', value: 0.5, min: 0, max: 1 };
const reflectionReference = {
  title: 'Keysight: Reflection Measurements',
  url: 'https://helpfiles.keysight.com/csg/m9485a/tutorials/reflection_measurements.htm',
};
const coefficientReference = {
  title: 'Virginia Tech Open Electromagnetics: Voltage Reflection Coefficient',
  url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Book%3A_Electromagnetics_I_(Ellingson)/03%3A_Transmission_Lines/3.12%3A_Voltage_Reflection_Coefficient',
};
const mismatchReference = {
  title: 'Virginia Tech Open Electromagnetics: Power Flow on Transmission Lines',
  url: 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Book%3A_Electromagnetics_I_(Ellingson)/03%3A_Transmission_Lines/3.20%3A_Power_Flow_on_Transmission_Lines',
};

const receiverNoiseReference = {
  title: 'Analog Devices: Improving Receiver Sensitivity with External LNA',
  url: 'https://analog.com/media/en/technical-documentation/tech-articles/improving-receiver-sensitivity-with-external-lna.pdf',
};

const distance: CatalogTool['fields'][number] = {
  label: 'Distance', unit: 'm', value: 500, min: 0, exclusiveMin: true,
  units: [{ symbol: 'm', factor: 1 }, { symbol: 'km', factor: 1e3 }],
};
const bandwidth = { ...frequency, label: 'Equivalent noise bandwidth', value: 1e6 };
const boltzmann = 1.380649e-23;
const referenceTemperature = 290;
const wattsToDbm = (watts: number) => 10 * Math.log10(watts) + 30;

export const rf: readonly CatalogTool[] = [
  linkBudget,
  {
    slug: 'dbm-to-watts', title: 'dBm to Watts', category: 'rf',
    description: 'Convert an absolute power level in dBm to watts.',
    fields: [{ label: 'Power level', unit: 'dBm', value: 30, min: -300, max: 300 }],
    outputs: [{ label: 'Power', unit: 'W', formula: 'P = 10^((dBm − 30)/10) W' }],
    solve: ([dbm]) => [10 ** ((dbm - 30) / 10)],
    example: [1],
    assumptions: 'The reference is 1 mW. Enter −300 to +300 dBm. A finite level gives positive power; power tends to 0 W as the level tends to −∞ dBm.',
    reference: decibelReference,
  },
  {
    slug: 'watts-to-dbm', title: 'Watts to dBm', category: 'rf',
    description: 'Express positive power in decibels referenced to one milliwatt.',
    fields: [{ label: 'Power', unit: 'W', value: 0.1, min: 0, exclusiveMin: true, units: [
      { symbol: 'W', factor: 1 }, { symbol: 'mW', factor: 1e-3 }, { symbol: 'µW', factor: 1e-6 },
    ] }],
    outputs: [{ label: 'Power level', unit: 'dBm', formula: 'dBm = 10 log10(P / 1 W) + 30' }],
    solve: ([watts]) => [wattsToDbm(watts)],
    example: [20],
    assumptions: 'Power must be positive. As power approaches 0 W from above the level tends to −∞ dBm; zero has no finite dBm value.',
    reference: decibelReference,
  },
  {
    slug: 'dbw-conversion', title: 'dBW Conversion', category: 'rf',
    description: 'Convert decibels relative to one watt to watts and dBm.',
    fields: [{ label: 'Power level', unit: 'dBW', value: 0, min: -300, max: 300 }],
    outputs: [
      { label: 'Power', unit: 'W', formula: 'P = 10^(dBW/10) W' },
      { label: 'Power level', unit: 'dBm', formula: 'dBm = dBW + 30' },
    ],
    solve: ([dbw]) => [10 ** (dbw / 10), dbw + 30],
    example: [1, 30],
    assumptions: '0 dBW = 1 W = 30 dBm. Enter −300 to +300 dBW. Power tends to 0 W as the level tends to −∞ dBW.',
    reference: decibelReference,
  },
  {
    slug: 'wavelength', title: 'Wavelength in a Medium', category: 'rf',
    description: 'Compute wavelength from frequency and a known phase velocity, such as in a cable dielectric.',
    fields: [{ ...frequency, value: 100_000_000 }, { label: 'Phase velocity', unit: 'm/s', value: 200_000_000, min: 0, exclusiveMin: true }],
    outputs: [{ label: 'Wavelength', unit: 'm', formula: 'λ = v_phase / f' }],
    solve: ([f, speed]) => [speed / f],
    example: [2],
    assumptions: 'Use the phase velocity at the specified frequency, not the group or signal velocity. At fixed positive velocity, wavelength grows without bound as frequency approaches zero from above.',
    reference: {
      title: 'OpenStax Physics: Wave Properties — Speed, Amplitude, Frequency, and Period',
      url: 'https://openstax.org/books/physics/pages/13-2-wave-properties-speed-amplitude-frequency-and-period',
    },
  },
  {
    slug: 'frequency-to-wavelength', title: 'Frequency to Wavelength', category: 'rf',
    description: 'Convert radio frequency to free-space wavelength using the exact vacuum speed of light.',
    fields: [frequency],
    outputs: [{ label: 'Free-space wavelength', unit: 'm', formula: 'λ₀ = 299,792,458 m/s / f' }],
    solve: ([f]) => [c / f],
    example: [1],
    assumptions: 'This uses vacuum propagation. Wavelength grows without bound as frequency approaches zero from above.',
    reference: wavelengthReference,
  },
  {
    slug: 'antenna-dipole-length', title: 'Half-Wave Dipole Antenna Length', category: 'rf',
    description: 'Estimate total tip-to-tip length and the length of each arm of a center-fed dipole.',
    fields: [frequency, shortening],
    outputs: [
      { label: 'Total length', unit: 'm', formula: 'L = Kc / (2f)' },
      { label: 'Length per arm', unit: 'm', formula: 'L_arm = L / 2' },
    ],
    solve: ([f, factor]) => {
      const total = factor * (c / 2 / f);
      return [total, total / 2];
    },
    example: [0.48, 0.24],
    assumptions: 'The length factor K is the physical length divided by the ideal half wavelength; 1 is ideal. This is a starting estimate; conductor diameter, mounting, and nearby objects alter resonance. Frequency must be positive.',
    reference: antennaReference,
  },
  {
    slug: 'quarter-wave-antenna-length', title: 'Quarter-Wave Antenna Length', category: 'rf',
    description: 'Estimate the radiating element length of a quarter-wave monopole over a ground plane.',
    fields: [frequency, { ...shortening, value: 1 }],
    outputs: [{ label: 'Element length', unit: 'm', formula: 'L = Kc / (4f)' }],
    solve: ([f, factor]) => [factor * (c / 4 / f)],
    example: [0.25],
    assumptions: 'K is a user-supplied shortening factor, not a feedline velocity factor. The ground plane is not included in the length. Tune in the installed environment. Frequency must be positive.',
    reference: antennaReference,
  },
  {
    slug: 'vswr', title: 'VSWR', category: 'rf',
    description: 'Calculate voltage standing-wave ratio from the magnitude of the load reflection coefficient.',
    fields: [reflectionMagnitude],
    outputs: [{ label: 'Voltage standing-wave ratio', unit: ':1', formula: 'VSWR = (1 + |Γ|) / (1 − |Γ|)' }],
    solve: ([g]) => g === 1 ? 'VSWR is infinite at total reflection (|Γ| = 1).' : [(1 + g) / (1 - g)],
    example: [3],
    assumptions: 'For a passive load on a lossless line, perfect match gives 1:1. Total reflection gives +∞, so no finite result is displayed there.',
    reference: reflectionReference,
  },
  {
    slug: 'return-loss', title: 'Return Loss', category: 'rf',
    description: 'Convert voltage reflection magnitude to positive-convention return loss.',
    fields: [{ ...reflectionMagnitude, exclusiveMin: true }],
    outputs: [{ label: 'Return loss', unit: 'dB', formula: 'RL = −20 log10(|Γ|)' }],
    solve: ([g]) => [g === 1 ? 0 : -20 * Math.log10(g)],
    example: [6.020599913279624],
    assumptions: 'Return loss is the negative of S11 in dB. Total reflection gives 0 dB; as |Γ| approaches 0 (perfect match), return loss approaches +∞. The input excludes that nonfinite endpoint.',
    reference: reflectionReference,
  },
  {
    slug: 'reflection-coefficient', title: 'Reflection Coefficient', category: 'rf',
    description: 'Find signed voltage reflection and reflected power for a resistive load on a real-impedance line.',
    fields: [
      { label: 'Load resistance', unit: 'Ω', value: 150, min: 0 },
      { label: 'Line characteristic impedance', unit: 'Ω', value: 50, min: 0, exclusiveMin: true },
    ],
    outputs: [
      { label: 'Signed voltage reflection', unit: 'ratio', formula: 'Γ = (R_L − Z₀) / (R_L + Z₀)' },
      { label: 'Voltage reflection magnitude', unit: 'ratio', formula: '|Γ| = abs(Γ)' },
      { label: 'Reflected power', unit: '%', formula: 'P_ref / P_inc × 100 = 100|Γ|²' },
    ],
    solve: ([load, line]) => {
      const scale = Math.max(load, line);
      const g = ((load - line) / scale) / (load / scale + line / scale);
      return [g, Math.abs(g), 100 * g ** 2];
    },
    example: [0.5, 0.5, 25],
    assumptions: 'Purely resistive load and real positive characteristic impedance only. A short gives Γ = −1; an open is the limit Γ → +1 as load resistance tends to infinity.',
    reference: coefficientReference,
  },
  {
    slug: 'mismatch-loss', title: 'Mismatch Loss', category: 'rf',
    description: 'Calculate the power loss due solely to reflection at a passive load.',
    fields: [reflectionMagnitude],
    outputs: [{ label: 'Mismatch loss', unit: 'dB', formula: 'ML = −10 log10(1 − |Γ|²)' }],
    solve: ([g]) => g === 1 ? 'Mismatch loss is infinite at total reflection (|Γ| = 1).'
      : [g === 0 ? 0 : -10 * Math.log1p(-g * g) / Math.LN10],
    example: [1.2493873660829993],
    assumptions: 'Loss is relative to incident power at one interface; it excludes cable loss and source re-reflections. Perfect match gives 0 dB. At total reflection, accepted power is zero and loss is +∞.',
    reference: mismatchReference,
  },
  {
    slug: 'fresnel-zone', title: 'Fresnel Zone Radius', category: 'rf',
    description: 'Estimate the radius of a Fresnel zone around the line of sight at a point between two radio antennas.',
    fields: [
      { ...frequency, value: 2_997_924_580 }, { ...distance, label: 'Distance from transmitter' },
      { ...distance, label: 'Distance from receiver' }, { label: 'Zone number', unit: '', value: 1, min: 1, integer: true },
    ],
    outputs: [{ label: 'Outer zone radius', unit: 'm', formula: 'rₙ ≈ √(n(c/f)d₁d₂ / (d₁ + d₂))' }],
    solve: ([f, d1, d2, n]) => {
      const shorter = Math.min(d1, d2);
      const effectiveDistance = shorter / (1 + shorter / Math.max(d1, d2));
      return [Math.sqrt(n * (c / f) * effectiveDistance)];
    },
    example: [5],
    assumptions: 'Distances are measured along the straight line of sight. This paraxial approximation is for interior points with radius small relative to both path segments; it is not valid at the antennas. It does not model terrain or diffraction loss.',
    reference: {
      title: 'ITU-R P.526-12: Propagation by diffraction, §2.1, Eq. (2)',
      url: 'https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.526-12-201202-S%21%21PDF-E.pdf#page=4',
    },
  },
  {
    slug: 'thermal-noise', title: 'Thermal Noise', category: 'rf',
    description: 'Estimate the available thermal noise power from a matched source over an equivalent noise bandwidth.',
    fields: [{ label: 'Noise temperature', unit: 'K', value: referenceTemperature, min: 0, exclusiveMin: true }, bandwidth],
    outputs: [
      { label: 'Thermal noise power', unit: 'W', formula: 'N = kTB' },
      { label: 'Thermal noise level', unit: 'dBm', formula: 'N_dBm = 10 log10(N / 1 mW)' },
    ],
    solve: ([temperature, hz]) => {
      const watts = (boltzmann * Math.max(temperature, hz)) * Math.min(temperature, hz);
      if (watts === 0) return 'Noise power is below the representable range; increase temperature or bandwidth.';
      return [watts, wattsToDbm(watts)];
    },
    example: [4.0038821e-15, -113.97518719422811],
    assumptions: 'Use absolute noise temperature, not necessarily ambient temperature. The classical approximation uses Boltzmann’s constant k = 1.380649 × 10⁻²³ J/K and applies when photon energy is small compared with kT across the band. In this model, N tends to 0 W and the level tends to −∞ dBm as T or B tends to zero. Both inputs must be positive.',
    reference: receiverNoiseReference,
  },
  {
    slug: 'receiver-sensitivity', title: 'Receiver Sensitivity', category: 'rf',
    description: 'Estimate the minimum received power needed to meet a specified signal-to-noise ratio.',
    fields: [bandwidth, { label: 'Receiver noise figure', unit: 'dB', value: 5, min: 0 },
      { label: 'Required signal-to-noise ratio', unit: 'dB', value: 10 }],
    outputs: [{ label: 'Receiver sensitivity', unit: 'dBm', formula: 'P_min = 10 log10(k × 290 K × B / 1 mW) + NF + SNR_req' }],
    solve: ([hz, nf, snr]) => [wattsToDbm(boltzmann * referenceTemperature) + 10 * Math.log10(hz) + nf + snr],
    example: [-98.97518719422811],
    assumptions: 'Uses the standard 290 K matched-source noise reference and an input-referred receiver noise figure. Specify the required SNR for your modulation and error-rate target. Excludes interference and implementation margin; positive bandwidth is required.',
    reference: receiverNoiseReference,
  },
  {
    slug: 'doppler-frequency', title: 'One-Way RF Doppler Shift', category: 'rf',
    description: 'Estimate the carrier shift from relative radial motion on a direct civilian communications link.',
    fields: [{ ...frequency, label: 'Transmitted carrier' }, {
      label: 'Radial closing speed', unit: 'm/s', value: 30, min: -c / 1000, max: c / 1000,
      units: [{ symbol: 'm/s', factor: 1 }, { symbol: 'km/h', factor: 1 / 3.6 }],
    }],
    outputs: [
      { label: 'Signed frequency shift', unit: 'Hz', formula: 'Δf ≈ f_TX v_rad / c' },
      { label: 'Received frequency', unit: 'Hz', formula: 'f_RX ≈ f_TX + Δf' },
    ],
    solve: ([f, radial]) => {
      const shift = f * (radial / c);
      return [shift, f + shift];
    },
    example: [30, 299_792_488],
    assumptions: 'First-order vacuum approximation, restricted to speeds up to 0.001c. Positive radial speed means closing; negative means separating. No reflected path or two-way tracking.',
    reference: {
      title: 'OpenStax University Physics: Doppler Effect for Light',
      url: 'https://openstax.org/books/university-physics-volume-3/pages/5-7-doppler-effect-for-light',
    },
  },
];
