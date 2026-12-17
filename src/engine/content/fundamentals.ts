import type { ToolContent } from './types';

export const fundamentalsContent: Record<string, ToolContent> = {
  'right-triangle': {
    how: 'Given the two legs meeting at a right angle, the calculator finds the hypotenuse with Pythagoras, both acute angles with inverse tangents, and the triangle’s area.',
    vars: [
      { sym: 'a, b', text: 'The two perpendicular legs, in metres.' },
      { sym: 'c', text: 'Hypotenuse, in metres.' },
      { sym: 'A, B', text: 'Acute angles opposite legs a and b, in degrees.' },
      { sym: 'Areal', text: 'Triangle area, in m².' },
    ],
    origin: 'The Pythagorean rule c² = a² + b² is on Babylonian tablets about a thousand years before Pythagoras. Proclus credits him with the first proof, and legend says he sacrificed an ox to celebrate it.',
  },
  'triangle-area': {
    how: 'Given three sides, the calculator computes area from Heron’s formula, rearranged so that slivers of triangles don’t lose precision. The sides must be able to close into a triangle.',
    vars: [
      { sym: 'a, b, c', text: 'The three side lengths, in metres.' },
      { sym: 's', text: 'Semi-perimeter, (a + b + c)/2.' },
      { sym: 'Area', text: 'Triangle area, in m².' },
    ],
    origin: 'Heron of Alexandria recorded his formula in the 1st century CE in his Metrica, alongside a proof. The numerically gentle rearrangement used here is due to W. Kahan, who published it in 2000 for long, thin triangles.',
  },
  'quadratic-roots': {
    how: 'Solves ax² + bx + c = 0 for its two real roots and sorts them low to high. A zero leading coefficient or a negative discriminant returns a message instead of complex numbers.',
    vars: [
      { sym: 'a, b, c', text: 'Coefficients of ax² + bx + c = 0; a must be nonzero.' },
      { sym: 'x', text: 'The two roots (equal when the discriminant is zero).' },
    ],
    origin: 'Muhammad ibn Musa al-Khwarizmi solved quadratics by completing the square in Baghdad around 820 CE, in a book whose title gave us the word “algebra”. The compact ± formula we use today reached Europe through 16th-century symbolists.',
  },
  'z-score': {
    how: 'Expresses a measurement as a signed number of standard deviations from the mean: how unusual the value is, regardless of the original units.',
    vars: [
      { sym: 'x', text: 'The measurement being standardized.' },
      { sym: 'μ', text: 'Mean of the reference distribution.' },
      { sym: 'σ', text: 'Standard deviation of that distribution (must be positive).' },
      { sym: 'z', text: 'Signed standard score.' },
    ],
    origin: 'Adolphe Quetelet’s 1835 idea of “the average man” and Karl Pearson’s 1890s work on standard deviation gave statistics its measuring stick of spread. Standard scores made it possible to compare apples and oranges; the z notation was popularized in the 20th century.',
  },
  'slope-grade': {
    how: 'Turns a vertical rise over a horizontal run into a percent grade, an angle in degrees, and the sloped surface length.',
    vars: [
      { sym: 'rise', text: 'Vertical rise, in metres (negative for downhill).' },
      { sym: 'run', text: 'Horizontal run, in metres.' },
      { sym: 'Grade', text: 'Slope as a percentage: 100 × rise/run.' },
      { sym: 'θ', text: 'Angle above horizontal, in degrees.' },
      { sym: 'L', text: 'Sloped length, in metres.' },
    ],
    origin: 'Roman surveyors built aqueducts with gradients around 1 in 100 using the chorobates and dioptra, long before the percent grade notation. Modern road signs still use that ratio, because percent grade is easier to estimate than an angle.',
  },
  'cylindrical-volume': {
    how: 'Computes the interior capacity of a straight, full cylindrical container from its internal diameter and height, in cubic metres and litres.',
    vars: [
      { sym: 'd', text: 'Internal diameter, in metres.' },
      { sym: 'h', text: 'Interior height, in metres.' },
      { sym: 'V', text: 'Capacity, in m³ and litres.' },
    ],
    origin: 'Archimedes of Syracuse proved around 250 BCE that a sphere fits inside a cylinder at 2/3 its volume, and asked for the figure on his tomb. The cylinder volume formula itself was standard in Egyptian and Babylonian practical geometry long before him.',
  },
  'volumetric-flow': {
    how: 'Multiplies the circular pipe’s cross-sectional area by the mean fluid speed along the pipe to get volume flow per second, and converts that to litres per minute.',
    vars: [
      { sym: 'd', text: 'Internal diameter, in metres.' },
      { sym: 'v', text: 'Mean flow speed across the section, in m/s.' },
      { sym: 'Q', text: 'Volumetric flow, in m³/s and L/min.' },
    ],
    origin: 'Sextus Julius Frontinus, appointed Rome’s water commissioner in 97 CE, wrote De aquaeductu and measured aqueduct flows by the cross-section of pipes — a crude form of Q = Av. The continuity equation came into its modern form with the calculus of the 1700s.',
  },
  'material-density': {
    how: 'Divides measured mass by volume to get bulk density, in kg/m³ and g/cm³. Whether voids count depends on the volume you measure.',
    vars: [
      { sym: 'm', text: 'Mass, in kilograms.' },
      { sym: 'V', text: 'Volume, in cubic metres.' },
      { sym: 'ρ', text: 'Bulk density, in kg/m³ or g/cm³.' },
    ],
    origin: 'Archimedes is said to have solved a gold-crown fraud in a bathtub around 250 BCE, leaping out shouting “Eureka!”. Whether or not the story is true, his displacement method is the classic way to measure an irregular object’s density.',
  },
  'linear-thermal-expansion': {
    how: 'Estimates how much a solid grows when heated: original length times the expansion coefficient times the temperature change.',
    vars: [
      { sym: 'L0', text: 'Original length, in metres.' },
      { sym: 'α', text: 'Coefficient of linear expansion, in 1/K.' },
      { sym: 'ΔT', text: 'Temperature change, in kelvin.' },
      { sym: 'ΔL', text: 'Change in length, in metres.' },
    ],
    origin: 'Railway engineers learned thermal expansion the hard way in the 1800s, leaving gaps between rail ends and building expansion joints into bridges. The Eiffel Tower is said to grow about 15 cm taller on a hot day.',
  },
  'sensible-heat': {
    how: 'Estimates the heat needed to change a substance’s temperature without changing its phase: mass times specific heat capacity times temperature change.',
    vars: [
      { sym: 'm', text: 'Mass, in kilograms.' },
      { sym: 'c', text: 'Specific heat capacity, in J/(kg·K).' },
      { sym: 'ΔT', text: 'Temperature change, in kelvin.' },
      { sym: 'Q', text: 'Heat transferred, in joules.' },
    ],
    origin: 'Joseph Black, a Scottish chemist, distinguished “quantity of heat” from temperature in the 1760s and measured specific heats of substances for the first time. The word “sensible” heat later distinguished it from hidden (latent) heat.',
  },
  'phase-change-energy': {
    how: 'Estimates the heat needed to melt or vaporize a substance at constant temperature: mass times the specific latent heat for that change.',
    vars: [
      { sym: 'm', text: 'Mass changing phase, in kilograms.' },
      { sym: 'L', text: 'Specific latent heat of fusion or vaporization, in kJ/kg.' },
      { sym: 'Q', text: 'Heat magnitude, in kilojoules.' },
    ],
    origin: 'In 1761 Joseph Black noticed that ice melting in water absorbed heat without warming, coining “latent heat” for the hidden quantity. James Watt used the insight — steam holds far more heat than water at the same temperature — when improving the steam engine.',
  },
  'ideal-gas-moles': {
    how: 'Applies the ideal gas law to find the amount of gas in moles from pressure, volume, and absolute temperature, using the exact value of the gas constant R.',
    vars: [
      { sym: 'p', text: 'Absolute pressure, in kilopascals.' },
      { sym: 'V', text: 'Volume, in litres.' },
      { sym: 'T', text: 'Absolute temperature, in kelvin.' },
      { sym: 'n', text: 'Amount of gas, in moles.' },
      { sym: 'R', text: 'Gas constant, 8.314462618 J/(mol·K).' },
    ],
    origin: 'Amedeo Avogadro proposed in 1811 that equal volumes of gases at the same conditions hold equal numbers of molecules. Wilhelm Ostwald coined the word “mole” in 1893, and the gas constant R settled at its exact modern value with the 2019 SI redefinition.',
  },
  'axial-stress': {
    how: 'Divides the concentric axial force by the cross-sectional area to give average normal stress in megapascals and pascals. A negative force yields a negative, compressive stress.',
    vars: [
      { sym: 'F', text: 'Concentric axial force along the member axis, in newtons.' },
      { sym: 'A', text: 'Cross-sectional area perpendicular to the force, in square metres.' },
      { sym: 'σ', text: 'Average normal stress, in MPa and Pa; positive in tension.' },
    ],
    origin: 'Augustin-Louis Cauchy introduced the modern concept of stress in the 1820s, defining it as force per unit area on an internal plane. His traction idea turned the older engineering rules into σ = F/A for simple axial loading.',
  },
  'trapezoid-area': {
    how: 'Multiplies the average of the two parallel sides by the perpendicular height to get area. It also reports the median width and, for a symmetric trapezoid, the sloped side length.',
    vars: [
      { sym: 'a, b', text: 'Parallel sides (bases) of the trapezoid, in metres.' },
      { sym: 'h', text: 'Perpendicular height between the bases, in metres.' },
      { sym: 'm', text: 'Median width, the average of the two bases, in metres.' },
      { sym: 's', text: 'Isosceles sloped side, in metres.' },
    ],
    origin: 'The word trapezoid comes from the Greek trapeza, meaning table, plus eidos, shape. Babylonian surveyors measured four-sided fields by the average of opposite sides times the width — a rule that is exact for trapezoids.',
  },
};
