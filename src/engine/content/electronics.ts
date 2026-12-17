import type { ToolContent } from './types';

export const electronicsContent: Record<string, ToolContent> = {
  'voltage-divider': {
    how: 'Two resistors in series split the supply voltage in proportion to their values. The calculator applies Vout = Vin × Rlower / (Rupper + Rlower), assuming nothing draws current from the output node.',
    vars: [
      { sym: 'Vin', text: 'Supply voltage across the pair, in volts.' },
      { sym: 'Rupper', text: 'Resistance from supply to the output, in kΩ.' },
      { sym: 'Rlower', text: 'Resistance from the output to ground, in kΩ.' },
      { sym: 'Vout', text: 'Unloaded output voltage, in volts.' },
    ],
    origin: 'Dividers appear in the earliest electrical texts, but their modern form arrived with the potentiometer: Johann Christian Poggendorff’s 1840s variable divider for comparing battery voltages without drawing current.',
  },
  'rc-low-pass-filter': {
    how: 'A resistor in series and a capacitor to ground pass low frequencies and shunt high ones away. The calculator finds the −3 dB cutoff frequency 1/(2πRC) and shows how much a signal at your chosen frequency is attenuated, in dB.',
    vars: [
      { sym: 'R', text: 'Series resistance, in kΩ.' },
      { sym: 'C', text: 'Capacitance from output to ground, in nF.' },
      { sym: 'f', text: 'Signal frequency you care about.' },
      { sym: 'fc', text: 'Cutoff frequency where output falls 3 dB, in Hz.' },
      { sym: 'Gain', text: 'Output level at f relative to input, in dB (negative = weaker).' },
    ],
    origin: 'Filter theory took off in the 1920s when George Campbell at Bell Labs and Otto Zobel developed image-parameter filter design to separate telephone channels. The single-pole RC section is the simplest building block of that work.',
  },
  'led-resistor': {
    how: 'Subtracts the combined forward voltage of the LED string from the supply voltage, divides by the target current to size a series resistor, and shows how much power that resistor has to shed as heat.',
    vars: [
      { sym: 'Vs', text: 'Supply voltage, in volts.' },
      { sym: 'n', text: 'Number of LEDs wired in series.' },
      { sym: 'Vf', text: 'Forward voltage of a single LED, in volts.' },
      { sym: 'I', text: 'Target LED current, in amperes.' },
      { sym: 'R', text: 'Series resistance needed, in ohms.' },
      { sym: 'P', text: 'Power dissipated in the resistor, in watts.' },
    ],
    origin: 'Nick Holonyak Jr. built the first practical visible-light LED at General Electric in 1962. Early indicator LEDs needed tens of milliamps, which made the series-resistor calculation a fixture of hobbyist and service manuals ever since.',
  },
  'rc-high-pass-filter': {
    how: 'Feed the signal through a capacitor and take the output across the resistor: high frequencies pass and low ones are blocked. You get the cutoff frequency, the linear gain magnitude at your frequency, and that gain in decibels.',
    vars: [
      { sym: 'R', text: 'Resistance the output is taken across, in ohms.' },
      { sym: 'C', text: 'Series capacitance, in farads.' },
      { sym: 'f', text: 'Signal frequency, in hertz.' },
      { sym: 'fc', text: 'Cutoff frequency, in hertz.' },
      { sym: '|H|', text: 'Gain magnitude at f as a ratio.' },
      { sym: 'G', text: 'Gain at f in decibels.' },
    ],
    origin: 'Taking the output across the resistor instead of the capacitor turns the same RC network into a high-pass filter. Both forms were analysed together in the early telephone-line and audio work that founded network theory.',
  },
  'rl-filter': {
    how: 'A resistor and inductor in series form a filter with cutoff R/(2πL). Taking the output across the resistor gives a low-pass response; taking it across the inductor gives a high-pass response. Both gains are reported.',
    vars: [
      { sym: 'R', text: 'Series resistance, in ohms.' },
      { sym: 'L', text: 'Inductance, in henries.' },
      { sym: 'f', text: 'Signal frequency, in hertz.' },
      { sym: 'fc', text: 'Cutoff frequency, in hertz.' },
      { sym: 'x', text: 'Frequency ratio f / fc.' },
      { sym: '|Hr|, |Hl|', text: 'Low-pass (across R) and high-pass (across L) gain magnitudes.' },
    ],
    origin: 'In 1832 Joseph Henry found that an electromagnet opposes changes in current, though his unit was only adopted in 1893. RL sections joined RC sections as telephone-line filters in the early 1900s.',
  },
  'lc-resonance': {
    how: 'An inductor stores energy in a magnetic field and a capacitor in an electric field. Paired together they trade it back and forth at a natural frequency of 1/(2π√LC).',
    vars: [
      { sym: 'L', text: 'Inductance, in henries.' },
      { sym: 'C', text: 'Capacitance, in farads.' },
      { sym: 'f0', text: 'Resonant frequency, in hertz.' },
    ],
    origin: 'In 1824 William Thomson (later Lord Kelvin) showed that a charged Leyden jar discharges as a damped oscillation, and in 1853 he derived the resonance period of an LC circuit — a decade before radio made the idea famous.',
  },
  'rlc-resonance': {
    how: 'Adding resistance to an LC tank damps it. The calculator reports the resonant frequency, the quality factor Q (how sharp the peak is), and the half-power bandwidth between the −3 dB points.',
    vars: [
      { sym: 'R', text: 'Total series resistance, in ohms.' },
      { sym: 'L', text: 'Inductance, in henries.' },
      { sym: 'C', text: 'Capacitance, in farads.' },
      { sym: 'f0', text: 'Resonant frequency, in hertz.' },
      { sym: 'Q', text: 'Quality factor: resonant frequency over bandwidth.' },
      { sym: 'Δf', text: 'Half-power bandwidth, in hertz.' },
    ],
    origin: 'The letter Q for coil sharpness was introduced by Kenneth S. Johnson of Westinghouse in a 1922 paper on telephone transmission circuits, and it stuck as the standard measure of resonant tanks.',
  },
  'rc-time-constant': {
    how: 'A resistor charging a capacitor follows an exponential curve that reaches 63% of a step in one time constant τ = RC. The calculator also gives the time to reach 90% of the final voltage, τ ln 10.',
    vars: [
      { sym: 'R', text: 'Resistance seen by the capacitor, in ohms.' },
      { sym: 'C', text: 'Capacitance, in farads.' },
      { sym: 'τ', text: 'Time constant, in seconds.' },
      { sym: 't90', text: 'Time to reach 90% of the final voltage, in seconds.' },
    ],
    origin: 'Capacitor discharge through a resistor was studied in the 1840s and 1850s, and the time constant became standard in telegraph cable design, where it explained why signal edges smeared. Heaviside’s 1880s transmission theory made τ = RC routine.',
  },
  'rl-time-constant': {
    how: 'Current in an inductor rises toward its final value with time constant τ = L/R. The calculator gives τ and the time for the current to reach 90% of its steady value.',
    vars: [
      { sym: 'R', text: 'Total series resistance, in ohms.' },
      { sym: 'L', text: 'Inductance, in henries.' },
      { sym: 'τ', text: 'Time constant, in seconds.' },
      { sym: 't90', text: 'Time to reach 90% of the steady current, in seconds.' },
    ],
    origin: 'Inductor time constants mattered as soon as coils entered telegraph and telephone lines. Michael Pupin’s 1900 loading coils used deliberate inductance to fight cable attenuation, and the L/R time constant was part of the design maths.',
  },
  'inverting-op-amp-gain': {
    how: 'For an ideal op-amp with a feedback resistor and an input resistor, closed-loop gain is simply −Rf / Rin. The minus sign means the output is inverted; the magnitude is just the resistor ratio.',
    vars: [
      { sym: 'Rin', text: 'Input resistance, in ohms.' },
      { sym: 'Rf', text: 'Feedback resistance, in ohms.' },
      { sym: 'Av', text: 'Closed-loop voltage gain (negative = inverting).' },
    ],
    origin: 'Harold Black’s 1927 negative-feedback patent at Bell Labs made op-amps possible, and the first vacuum-tube versions were built for analog computers in the 1940s. Reducing gain to a stable resistor ratio was the whole point of feedback.',
  },
  'non-inverting-op-amp-gain': {
    how: 'The signal enters the non-inverting input, while a resistor divider from output to ground sets the gain: 1 + Rf / Rg. The output stays in phase with the input and the input impedance is very high.',
    vars: [
      { sym: 'Rg', text: 'Resistance from inverting input to ground, in ohms.' },
      { sym: 'Rf', text: 'Feedback resistance from output to inverting input, in ohms.' },
      { sym: 'Av', text: 'Voltage gain (positive, in phase).' },
    ],
    origin: 'The μA741, designed by Dave Fullagar at Fairchild in 1968, made the op-amp a cheap off-the-shelf part, and its datasheet non-inverting amplifier — gain set by two resistors — became one of the most copied circuits in electronics.',
  },
  'differential-amplifier-gain': {
    how: 'With four matched resistors (R1 at each input, R2 in feedback and to ground), the circuit amplifies only the difference between the two inputs by R2 / R1 and rejects voltage common to both.',
    vars: [
      { sym: 'R1', text: 'Each input resistor, in ohms.' },
      { sym: 'R2', text: 'Feedback and ground resistor, in ohms.' },
      { sym: 'V+', text: 'Non-inverting input voltage, in volts.' },
      { sym: 'V−', text: 'Inverting input voltage, in volts.' },
      { sym: 'Ad', text: 'Differential gain, R2 / R1.' },
      { sym: 'Vo', text: 'Output voltage, in volts.' },
    ],
    origin: 'The four-resistor difference amplifier is a textbook op-amp circuit, but its famous descendant arrived in the 1960s: the three-op-amp instrumentation amplifier, built to read tiny bridge signals from strain gauges and medical electrodes.',
  },
  'adc-resolution': {
    how: 'An N-bit ADC divides its full-scale input span into 2^N codes. The calculator shows how many codes exist, the voltage size of one LSB step, and the largest code the converter can output.',
    vars: [
      { sym: 'N', text: 'Resolution, in bits.' },
      { sym: 'Vspan', text: 'Full-scale input span, in volts.' },
      { sym: 'M', text: 'Number of distinct output codes.' },
      { sym: 'Δ', text: 'One LSB step, in volts.' },
      { sym: 'kmax', text: 'Highest unsigned output code.' },
    ],
    origin: 'The successive-approximation ADC was patented in 1953 by Bernard M. Gordon and Robert F. Shaw, early in the push to digitize radar and telephony signals. The 2^N code count has been the language of converter resolution ever since.',
  },
  'dac-resolution': {
    how: 'An N-bit DAC maps each code to a fraction of its output span. The calculator counts the codes, shows the smallest step, and reports the highest output voltage, which falls one LSB short of full scale.',
    vars: [
      { sym: 'N', text: 'Resolution, in bits.' },
      { sym: 'Vspan', text: 'Nominal output span, in volts.' },
      { sym: 'M', text: 'Number of distinct codes.' },
      { sym: 'Δ', text: 'One LSB step, in volts.' },
      { sym: 'Vmax', text: 'Highest code output voltage, in volts.' },
    ],
    origin: 'Pulse-code modulation, patented by Alec Reeves in 1937, gave digital systems a reason to turn bits back into voltage — the DAC. N-bit resolution has set the step size ever since.',
  },
  'adc-quantization-noise': {
    how: 'Rounding each sample to the nearest code introduces an error no bigger than half an LSB, which behaves like noise. The calculator gives its RMS value and the best possible SNR for a full-scale sine wave.',
    vars: [
      { sym: 'N', text: 'Resolution, in bits.' },
      { sym: 'Vspan', text: 'Full-scale input span, in volts.' },
      { sym: 'Vrms', text: 'RMS quantization noise, in volts.' },
      { sym: 'SNR', text: 'Full-scale sine signal-to-noise ratio, in dB.' },
    ],
    origin: 'W. R. Bennett’s 1948 Bell System Technical Journal paper “Spectra of Quantized Signals” worked out how rounding errors spread across frequency — the analysis behind the familiar 6.02N + 1.76 dB rule.',
  },
  '555-timer-astable': {
    how: 'The 555’s capacitor charges through Ra + Rb and discharges through Rb alone, so the output stays high a little longer than it stays low. The calculator gives both phases, the frequency, and the high-time duty cycle.',
    vars: [
      { sym: 'Ra', text: 'Resistance from supply to discharge pin, in ohms.' },
      { sym: 'Rb', text: 'Resistance from discharge pin to capacitor, in ohms.' },
      { sym: 'C', text: 'Timing capacitance, in farads.' },
      { sym: 'th, tl', text: 'Output high time and low time, in seconds.' },
      { sym: 'f', text: 'Oscillation frequency, in hertz.' },
      { sym: 'D', text: 'Fraction of each cycle spent high, in percent.' },
    ],
    origin: 'Hans Camenzind designed the 555 in 1971 at Signetics, largely alone and with hand-cut layout, and picked the 5–15 V window and its three-resistor divider. It is often called the best-selling chip in history, with more than a billion made.',
  },
  '555-timer-monostable': {
    how: 'A trigger starts the 555’s output high, and the external resistor and capacitor time the pulse until the capacitor reaches two-thirds of the supply — about ln(3) × RC, roughly 1.1 RC.',
    vars: [
      { sym: 'R', text: 'Timing resistance, in ohms.' },
      { sym: 'C', text: 'Timing capacitance, in farads.' },
      { sym: 't', text: 'Output pulse width, in seconds.' },
    ],
    origin: 'The one-shot was one of the first applications shown in Camenzind’s original 555 datasheet. Its ln(3) constant is simply how long a capacitor takes to charge from 0 to 2/3 of the supply through a resistor.',
  },
  'capacitor-energy': {
    how: 'Energy stored in a capacitor rises with the square of its voltage. The calculator multiplies half the capacitance by voltage squared to give joules.',
    vars: [
      { sym: 'C', text: 'Capacitance, in farads.' },
      { sym: 'V', text: 'Voltage across the capacitor, in volts.' },
      { sym: 'E', text: 'Stored energy, in joules.' },
    ],
    origin: 'The factor ½ puzzled early electricians, who expected work to equal charge times voltage. The missing half is real: it is lost as heat in the connecting wires when an uncharged capacitor is switched onto a charged one.',
  },
  'inductor-energy': {
    how: 'An inductor stores energy in its magnetic field in proportion to the square of the current flowing through it: E = ½LI².',
    vars: [
      { sym: 'L', text: 'Inductance, in henries.' },
      { sym: 'I', text: 'Current through the inductor, in amperes.' },
      { sym: 'E', text: 'Stored energy, in joules.' },
    ],
    origin: 'Faraday and Henry showed that a changing current induces a voltage, but it was Maxwell’s 1865 electromagnetic theory that placed energy in the magnetic field itself, giving ½LI² its physical meaning.',
  },
  'mosfet-conduction-loss': {
    how: 'When a MOSFET is on it behaves roughly like a resistor, RDS(on). Using the RMS current while on, the calculator works out I²R heating averaged over a switching cycle by the duty cycle.',
    vars: [
      { sym: 'Ion,rms', text: 'RMS drain current during the on-time, in amperes.' },
      { sym: 'RDS(on)', text: 'Drain-source on-resistance, in ohms.' },
      { sym: 'D', text: 'On-time duty cycle, in percent.' },
      { sym: 'P', text: 'Average conduction loss, in watts.' },
    ],
    origin: 'Dawon Kahng and Martin Atalla built the first working MOSFET at Bell Labs in 1959. Its low on-resistance made switching supplies efficient, but conduction loss still sets efficiency and heatsink size.',
  },
  'wheatstone-bridge': {
    how: 'Finds the unknown fourth-arm resistance that balances a four-resistor bridge, where no current flows through the detector between the two junctions: Rₓ = R₂ × R₃ / R₁.',
    vars: [
      { sym: 'R₁', text: 'First known arm resistance, in ohms.' },
      { sym: 'R₂', text: 'Second known arm resistance, in ohms.' },
      { sym: 'R₃', text: 'Third known arm resistance, in ohms.' },
      { sym: 'Rₓ', text: 'Unknown arm resistance needed for balance, in ohms.' },
    ],
    origin: 'Samuel Hunter Christie described the balanced bridge in 1833. Charles Wheatstone took it up in 1843 and gave it his name. The null-balance method later became the heart of the strain gauge, patented by Arthur C. Ruge in 1938.',
  },
};
