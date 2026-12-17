import type { ToolContent } from './types';

export const electricalContent: Record<string, ToolContent> = {
  'ohms-law': {
    how: 'Enter any two of voltage, current, and resistance and leave the third blank. The calculator solves for the missing quantity with Ohm’s law and also multiplies voltage by current to show the power the resistor turns into heat.',
    vars: [
      { sym: 'V', text: 'Voltage across the resistor, in volts.' },
      { sym: 'I', text: 'Current flowing through it, in amperes.' },
      { sym: 'R', text: 'Resistance, in ohms.' },
      { sym: 'P', text: 'Power dissipated, in watts (V × I).' },
    ],
    origin: 'Georg Simon Ohm, a German schoolteacher, published the relationship in 1827 after testing wires of different lengths and thicknesses. His colleagues doubted the result at first; the ohm was named for him at the first International Electrical Congress in 1881.',
  },
  'voltage-drop': {
    how: 'The calculator turns resistivity, path length, and cross-sectional area into a conductor resistance with R = ρL/A, then applies Ohm’s law to show how many volts are lost along the run at the entered current.',
    vars: [
      { sym: 'ρ', text: 'Conductor resistivity in nΩ·m (copper is about 16.8).' },
      { sym: 'L', text: 'Total path length there and back, in metres.' },
      { sym: 'A', text: 'Cross-sectional area, in mm².' },
      { sym: 'I', text: 'Current carried, in amperes.' },
      { sym: 'ΔV', text: 'Voltage lost along the conductor, in volts.' },
    ],
    origin: 'Wire resistance is exactly what led Ohm to his law in 1826: he built circuits from wires of different lengths and measured the current with a torsion balance. The resistivity formula R = ρL/A grew straight out of those experiments.',
  },
  'amps-to-watts': {
    how: 'Multiplies voltage by current and by the power factor to give real power for a steady DC or single-phase AC load. Use a power factor of 1 for heaters, lamps, and other purely resistive loads.',
    vars: [
      { sym: 'V', text: 'Voltage across the load, in volts.' },
      { sym: 'I', text: 'Current the load draws, in amperes.' },
      { sym: 'PF', text: 'Power factor: 1 for DC or a resistive AC load.' },
      { sym: 'P', text: 'Real power consumed, in watts.' },
    ],
    origin: 'James Watt’s steam-engine improvements made power worth measuring, and the unit bearing his name was adopted in 1882. The electrical form P = VI comes from combining Joule’s heating experiments with Ohm’s law.',
  },
  'watts-to-amps': {
    how: 'Rearranges the power equation for current: divide real power by voltage and by the power factor. Handy for sizing a supply or fuse from a load’s wattage.',
    vars: [
      { sym: 'P', text: 'Real power of the load, in watts.' },
      { sym: 'V', text: 'Supply or load voltage, in volts.' },
      { sym: 'PF', text: 'Power factor: 1 for DC or resistive loads.' },
      { sym: 'I', text: 'Current drawn, in amperes.' },
    ],
    origin: 'Watt also coined the horsepower in 1769 to sell his engines against horses, so his name arrived with the very idea of comparing power sources. Rearranging P = VI to find current is the everyday version of the same comparison.',
  },
  'three-phase-power': {
    how: 'Enter line-to-line RMS voltage, RMS line current, and power factor for a balanced three-phase load. You get apparent power (√3 × VLL × IL), real power after the power factor, and the size of the reactive power.',
    vars: [
      { sym: 'VLL', text: 'Line-to-line RMS voltage, in volts.' },
      { sym: 'IL', text: 'RMS line current, in amperes.' },
      { sym: 'PF', text: 'Power factor: real power divided by apparent power.' },
      { sym: 'S', text: 'Apparent power, in volt-amperes.' },
      { sym: 'P', text: 'Real power, in watts.' },
      { sym: '|Q|', text: 'Reactive power magnitude, in var.' },
    ],
    origin: 'Nikola Tesla’s 1888 AC motor and transformer patents, backed by Westinghouse, made three-phase power practical, and the Niagara Falls generators followed in 1895. The √3 comes from the three phases being 120° apart.',
  },
  'power-factor': {
    how: 'Builds the power triangle from real and reactive power: apparent power is the hypotenuse √(P² + Q²) and power factor is real power divided by apparent power. The sign of reactive power tells you whether the load is inductive or capacitive.',
    vars: [
      { sym: 'P', text: 'Real power doing useful work, in watts.' },
      { sym: 'Q', text: 'Reactive power, signed, in volt-amperes reactive.' },
      { sym: 'S', text: 'Apparent power, in volt-amperes.' },
      { sym: 'PF', text: 'Power factor between 0 and 1.' },
    ],
    origin: 'Charles Proteus Steinmetz, working for General Electric, introduced complex-number (phasor) analysis for AC circuits in 1893. Separating real and reactive power in the power triangle comes directly from that method.',
  },
  'transformer-turns-ratio': {
    how: 'Divides secondary winding turns by primary turns to get the turns ratio, then multiplies by the primary RMS voltage to predict the secondary RMS voltage of an ideal transformer.',
    vars: [
      { sym: 'Vp', text: 'Primary RMS voltage, in volts.' },
      { sym: 'Np', text: 'Number of turns on the primary winding.' },
      { sym: 'Ns', text: 'Number of turns on the secondary winding.' },
      { sym: 'n', text: 'Turns ratio, secondary over primary.' },
      { sym: 'Vs', text: 'Secondary RMS voltage, in volts.' },
    ],
    origin: 'William Stanley built the first practical AC transformer in 1885, and the Ganz works engineers Zipernowsky, Déri, and Bláthy patented the closed-core design that made it efficient. It works because Faraday’s 1831 induction law fixes the voltage per turn.',
  },
  'rms-voltage': {
    how: 'For a sine wave centred on zero, divides the peak voltage by √2 to give the RMS (effective) voltage — the value that produces the same heating in a resistor as a DC voltage of that size.',
    vars: [
      { sym: 'Vpeak', text: 'Peak amplitude of the sine wave, in volts (not peak-to-peak).' },
      { sym: 'Vrms', text: 'Effective (RMS) voltage, in volts.' },
    ],
    origin: 'During the 1880s “war of the currents”, engineers compared alternating and direct current by how much heat each produced in a resistor. That practical comparison — the same power as an equivalent DC voltage — became the RMS value.',
  },
  'electrical-energy-cost': {
    how: 'Multiplies average real power in kilowatts by hours of operation to get energy in kWh, then multiplies by the electricity rate to estimate the running cost.',
    vars: [
      { sym: 'P', text: 'Average real power, in watts (converted to kW).' },
      { sym: 't', text: 'Operating time, in hours.' },
      { sym: 'E', text: 'Energy used, in kilowatt-hours.' },
      { sym: 'rate', text: 'Electricity price, per kilowatt-hour.' },
    ],
    origin: 'Billing electricity by the kilowatt-hour grew out of Edison’s 1882 Pearl Street central station in Manhattan, where early customers were charged per lamp until practical electricity meters arrived.',
  },
  'resistors-series-parallel': {
    how: 'Enter two resistances to see the single resistance that replaces them in series (resistances add) or in parallel (conductances add, so the result is always smaller than the smallest resistor).',
    vars: [
      { sym: 'R1', text: 'First resistance, in ohms.' },
      { sym: 'R2', text: 'Second resistance, in ohms.' },
      { sym: 'Rs', text: 'Equivalent series resistance, in ohms.' },
      { sym: 'Rp', text: 'Equivalent parallel resistance, in ohms.' },
    ],
    origin: 'Gustav Kirchhoff formulated his two circuit laws in 1845 as a 21-year-old student at Königsberg. The series and parallel resistor rules are simply those laws applied to the simplest loops and nodes.',
  },
  'capacitors-series-parallel': {
    how: 'Capacitors combine the opposite way to resistors: parallel capacitances add, while series capacitances follow the reciprocal rule and come out smaller than the smallest capacitor in the chain.',
    vars: [
      { sym: 'C1', text: 'First capacitance, in microfarads.' },
      { sym: 'C2', text: 'Second capacitance, in microfarads.' },
      { sym: 'Cs', text: 'Equivalent series capacitance, in µF.' },
      { sym: 'Cp', text: 'Equivalent parallel capacitance, in µF.' },
    ],
    origin: 'Capacitors were first called condensers, the name given by Alessandro Volta in the 1780s after the 1745 Leyden jar showed charge could be stored on glass. Connecting jars in series and parallel was studied from the very start.',
  },
  'inductors-series-parallel': {
    how: 'Ideal inductors combine the same way as resistors: in series their inductances add, and in parallel the reciprocals add, giving an equivalent smaller than the smallest.',
    vars: [
      { sym: 'L1', text: 'First inductance, in millihenries.' },
      { sym: 'L2', text: 'Second inductance, in millihenries.' },
      { sym: 'Ls', text: 'Equivalent series inductance, in mH.' },
      { sym: 'Lp', text: 'Equivalent parallel inductance, in mH.' },
    ],
    origin: 'Joseph Henry noticed self-induction in 1832 while building electromagnets at Princeton, and Faraday reached the same idea independently in 1831. Oliver Heaviside coined the word inductance in 1886, and the henry became the unit in 1893.',
  },
  'wire-size-awg': {
    how: 'Converts an AWG gauge number to diameter with the geometric 92-based scale, then derives the cross-sectional area and the resistance of annealed copper per 1000 feet at 20 °C.',
    vars: [
      { sym: 'n', text: 'AWG gauge number; 0000 is entered as −3, 000 as −2, and 00 as −1.' },
      { sym: 'd', text: 'Conductor diameter, in millimetres and inches.' },
      { sym: 'A', text: 'Cross-sectional area of the conductor, in square millimetres.' },
      { sym: 'R', text: 'Annealed copper resistance per 1000 ft (304.8 m) at 20 °C, in ohms.' },
    ],
    origin: 'The gauge appeared in 1857 when J. R. Brown of the Waterbury Brass Company standardised brass and copper wire for drawing dies. Stepping 39 times by the 92nd root, about 1.1229 per step, it became the American Wire Gauge.',
  },
};
