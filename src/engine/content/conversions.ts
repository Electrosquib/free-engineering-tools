import type { ToolContent } from './types';

export const conversionsContent: Record<string, ToolContent> = {
  'length-conversion': {
    how: 'Enter a length in any listed unit. The calculator converts it to the SI base unit first, then scales to every other unit using exact, fixed conversion factors.',
    vars: [
      { sym: 'input', text: 'The value and unit you enter.' },
      { sym: 'm', text: 'Reference unit: the metre, in which the value is held during conversion.' },
      { sym: 'factor', text: 'Exact number of base units in one unit (1 ft = 0.3048 m).' },
    ],
    origin: 'The metre was defined in 1791 by the French Academy as one ten-millionth of the distance from the equator to the North Pole. Since 1983 it is the distance light travels in 1/299,792,458 of a second.',
  },
  'area-conversion': {
    how: 'Converts an area between SI and customary units. Square units scale by the square of their length factor, so 1 ft² uses 0.3048² m².',
    vars: [
      { sym: 'input', text: 'The area and unit you enter.' },
      { sym: 'm²', text: 'Reference unit: the square metre.' },
      { sym: 'factor', text: 'Exact m² in one unit (1 acre = 4,046.8564224 m²).' },
    ],
    origin: 'The acre began as the amount of land one ox team could plough in a day — “acre” is Old English for “field”. Britain’s Weights and Measures Act of 1824 and a later international agreement fixed it exactly in square metres.',
  },
  'volume-conversion': {
    how: 'Converts a volume between SI and customary units using exact factors: the litre is exactly 0.001 m³, and the US and imperial gallons are defined from fixed legal figures.',
    vars: [
      { sym: 'input', text: 'The volume and unit you enter.' },
      { sym: 'm³', text: 'Reference unit: the cubic metre.' },
      { sym: 'factor', text: 'Exact m³ in one unit (1 US gal = 0.003785411784 m³).' },
    ],
    origin: 'The litre was introduced in 1795 as one cubic decimetre during the French metric reforms. US and imperial gallons had already drifted apart: Britain fixed the imperial gallon at 10 pounds of water in 1824, while the US kept the older wine gallon.',
  },
  'pressure-conversion': {
    how: 'Converts pressure between SI and common engineering units using exact factors: 1 atm is exactly 101,325 Pa, and the psi is defined from the pound-force and the inch.',
    vars: [
      { sym: 'input', text: 'The pressure and unit you enter.' },
      { sym: 'Pa', text: 'Reference unit: the pascal (N/m²).' },
      { sym: 'factor', text: 'Exact pascals in one unit (1 atm = 101,325 Pa).' },
    ],
    origin: 'Evangelista Torricelli’s barometer of 1643 measured air pressure as a column of mercury for the first time. The pascal was only adopted as the SI pressure unit in 1971, named for Blaise Pascal.',
  },
  'temperature-conversion': {
    how: 'Temperature is the one common conversion with an offset, so the calculator converts to kelvin and back using shifts as well as scale factors. It converts temperatures, not temperature differences.',
    vars: [
      { sym: 'K', text: 'Absolute temperature in kelvin, the internal working scale.' },
      { sym: 'T°C', text: 'Celsius, shifted by +273.15 from kelvin.' },
      { sym: 'T°F', text: 'Fahrenheit, scaled 9/5 from Celsius and shifted by +32.' },
    ],
    origin: 'Daniel Fahrenheit built mercury thermometers in 1724, Anders Celsius proposed his centigrade scale in 1742 (with 100 as freezing), and Lord Kelvin in 1848 proposed an absolute scale anchored at absolute zero. The fixed 273.15 offset came with the modern definition of the kelvin.',
  },
  'energy-conversion': {
    how: 'Converts energy between SI and customary units using exact factors: 1 Wh is exactly 3,600 J and the thermochemical kilocalorie is exactly 4,184 J.',
    vars: [
      { sym: 'input', text: 'The energy and unit you enter.' },
      { sym: 'J', text: 'Reference unit: the joule.' },
      { sym: 'factor', text: 'Exact joules in one unit (1 kWh = 3,600,000 J).' },
    ],
    origin: 'James Prescott Joule’s 1840s paddle-wheel experiments showed that mechanical work and heat are the same thing, fixing the mechanical equivalent of heat. The joule was adopted as the SI energy unit in 1960.',
  },
  'power-conversion': {
    how: 'Converts power between watts, SI multiples, and mechanical horsepower using exact factors: 1 mechanical horsepower is 745.6998715822702 W.',
    vars: [
      { sym: 'input', text: 'The power and unit you enter.' },
      { sym: 'W', text: 'Reference unit: the watt.' },
      { sym: 'factor', text: 'Exact watts in one unit (1 hp = 745.7 W).' },
    ],
    origin: 'James Watt needed a unit to sell engines against horses, so he estimated the power of a draught horse and set 1 hp at 33,000 foot-pounds per minute in 1769. Metric horsepower — 735.5 W — stayed just different enough to confuse.',
  },
  'speed-conversion': {
    how: 'Converts speed between metres per second, km/h, mph, ft/s, and knots using exact factors. 1 knot is exactly one international nautical mile per hour.',
    vars: [
      { sym: 'input', text: 'The speed and unit you enter.' },
      { sym: 'm/s', text: 'Reference unit: metres per second.' },
      { sym: 'factor', text: 'Exact m/s in one unit (1 kn = 0.514444 m/s).' },
    ],
    origin: 'Sailors measured speed by heaving a knotted log line over the stern and counting the knots that paid out in a 28-second glass. That is why one nautical mile per hour is called a knot.',
  },
  'frequency-conversion': {
    how: 'Converts frequency between hertz and its decimal multiples kHz, MHz, GHz, and THz. These are plain powers of one thousand.',
    vars: [
      { sym: 'input', text: 'The frequency and unit you enter.' },
      { sym: 'Hz', text: 'Reference unit: hertz, cycles per second.' },
      { sym: 'factor', text: 'Exact hertz in one unit (1 MHz = 1,000,000 Hz).' },
    ],
    origin: 'Heinrich Hertz produced and measured radio waves in 1887–88. The hertz replaced cycles per second as the SI unit name in 1960, in his honour.',
  },
  'data-rate-conversion': {
    how: 'Converts data rates between bit-based and byte-based units. One byte is eight bits, and MB (decimal, 10⁶ bytes) is deliberately different from MiB (binary, 2²⁰ bytes).',
    vars: [
      { sym: 'input', text: 'The rate and unit you enter.' },
      { sym: 'bit/s', text: 'Reference unit: bits per second.' },
      { sym: 'factor', text: 'Exact bit/s in one unit (1 MiB/s = 8,388,608 bit/s).' },
    ],
    origin: 'Claude Shannon’s 1948 “A Mathematical Theory of Communication” made the bit the unit of information. The binary prefixes kibi, mebi, and gibi were added by the IEC in 1998 to end the confusion between 1,000 and 1,024.',
  },
};
