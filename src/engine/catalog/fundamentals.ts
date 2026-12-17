import type { CatalogCategory, CatalogField, CatalogTool } from './types';

const open = (book: string, page: string, title: string) => ({ title: `OpenStax — ${title}`, url: `https://openstax.org/books/${book}/pages/${page}` });
const right = open('precalculus-2e', '5-4-right-triangle-trigonometry', 'Right Triangle Trigonometry');
const geometry = open('precalculus-2e', '8-2-non-right-triangles-law-of-cosines', 'Law of Cosines');
const fluid = open('university-physics-volume-1', '14-key-equations', 'Fluid Mechanics');
const heat = open('university-physics-volume-2', '1-key-equations', 'Temperature and Heat');
const gas = open('university-physics-volume-2', '2-1-molecular-model-of-an-ideal-gas', 'Molecular Model of an Ideal Gas');
const field = (label: string, unit: string, value: number, domain?: '+' | '≥0'): CatalogField =>
  ({ label, unit, value, min: domain ? 0 : undefined, exclusiveMin: domain === '+' });
const out = (label: string, unit: string, formula: string) => ({ label, unit, formula });
function t(category: CatalogCategory, slug: string, title: string, description: string, fields: CatalogTool['fields'], outputs: CatalogTool['outputs'], solve: CatalogTool['solve'], example: number[], assumptions: string, reference: CatalogTool['reference']): CatalogTool {
  return { category, slug, title, description, fields, outputs, solve, example, assumptions, reference };
}
const m = (label: string, value: number) => field(label, 'm', value, '+');
export const fundamentals = [
  t('math', 'right-triangle', 'Right Triangle Calculator', 'Find the hypotenuse, acute angles, and area from two perpendicular sides.',
    [m('Leg a', 3), m('Leg b', 4)], [out('Hypotenuse', 'm', 'c = √(a² + b²)'), out('Angle opposite a', '°', 'A = atan2(a, b)'), out('Angle opposite b', '°', 'B = atan2(b, a)'), out('Area', 'm²', 'Areal = ab / 2')],
    ([a,b]) => [Math.hypot(a,b), Math.atan2(a,b)*180/Math.PI, Math.atan2(b,a)*180/Math.PI, a*b/2], [5, 36.86989765, 53.13010235, 6], 'The legs meet at 90°. Inverse tangent outputs are expressed in degrees.', right),
  t('math', 'triangle-area', 'Triangle Area from Three Sides', 'Calculate the area of a triangle from its three side lengths.',
    [m('Side a', 5), m('Side b', 5), m('Side c', 6)], [out('Area', 'm²', 'Area = √(s(s−a)(s−b)(s−c)), s = (a+b+c)/2')],
    sides => { const [a,b,c]=[...sides].sort((a,b)=>b-a); if (c <= a-b) return 'These sides do not form a triangle.'; return [Math.sqrt((a+(b+c))*(c-(a-b))*(c+(a-b))*(a+(b-c)))/4]; }, [12], 'The three sides must form a nondegenerate planar triangle. The computation rearranges Heron’s formula to reduce cancellation.', geometry),
  t('math', 'quadratic-roots', 'Quadratic Real Roots Calculator', 'Find and sort the two real roots of a quadratic equation.',
    [field('Coefficient a', '', 1), field('Coefficient b', '', -5), field('Coefficient c', '', 6)], [out('Lower root', '', 'x = (−b ± √(b²−4ac))/(2a)'), out('Upper root', '', 'x = (−b ± √(b²−4ac))/(2a)')],
    ([a,b,c]) => { if (a===0) return 'a must be nonzero.'; const scale=Math.max(Math.abs(a),Math.abs(b),Math.abs(c)); a/=scale;b/=scale;c/=scale;const d=b*b-4*a*c; if(d<0) return 'The equation has no real roots.'; if(d===0) return [-b/(2*a),-b/(2*a)]; const q=-(b+(b<0?-1:1)*Math.sqrt(d))/2;return [q/a,c/q].sort((a,b)=>a-b); }, [2,3], 'A repeated real root is listed twice. Complex roots and linear equations are outside this tool.', open('college-algebra-2e','2-5-quadratic-equations','Quadratic Equations')),
  t('math', 'z-score', 'Z-Score Calculator', 'Express a measurement as a signed number of standard deviations from its mean.',
    [field('Measurement', '', 85), field('Mean', '', 70), field('Standard deviation', '', 10, '+')], [out('Z-score', '', 'z = (x−μ)/σ')],
    ([x,mu,s]) => [(x-mu)/s], [1.5], 'This standardizes a value without assuming a normal distribution. It does not calculate an associated probability.', open('introductory-statistics-2e','2-7-measures-of-the-spread-of-the-data','Measures of the Spread of the Data')),
  t('civil', 'slope-grade', 'Slope Grade Calculator', 'Express vertical rise over horizontal run as percent grade, angle, and sloped length.',
    [field('Vertical rise', 'm', 1), m('Horizontal run', 10)], [out('Percent grade', '%', 'Grade = 100 × rise/run'), out('Angle', '°', 'θ = atan2(rise, run)'), out('Sloped length', 'm', 'L = √(rise² + run²)')],
    ([y,x]) => [100*(y/x), Math.atan2(y,x)*180/Math.PI, Math.hypot(y,x)], [10,5.710593137,10.04987562], 'Use horizontal distance, not the sloped surface length. Negative rise means downhill. This is geometry, not a check against accessibility or roadway standards.', right),
  t('civil', 'cylindrical-volume', 'Cylindrical Container Volume', 'Find the interior capacity of a straight, full cylindrical container.',
    [m('Internal diameter', 2), m('Interior height', 3)], [out('Capacity', 'm³', 'V = π(d/2)²h'), out('Capacity', 'L', 'L = 1,000 × V (m³)')],
    ([d,h]) => { const v=Math.PI*(d/2)**2*h; return [v,1e3*v]; }, [9.424777961,9424.777961], 'Use internal dimensions. Does not account for headspace, dished ends, or any pressure-vessel limits.', open('calculus-volume-2','2-key-equations','Volumes by the Disk Method')),
  t('civil', 'volumetric-flow', 'Volumetric Flow Calculator', 'Calculate volumetric flow from circular cross-section diameter and mean fluid speed.',
    [m('Internal diameter', .1), field('Mean flow speed', 'm/s', 2, '≥0')], [out('Volumetric flow', 'm³/s', 'Q = π(d/2)²v'), out('Volumetric flow', 'L/min', 'L/min = 60,000 × Q (m³/s)')],
    ([d,v]) => { const q=Math.PI*(d/2)**2*v; return [q,60000*q]; }, [.01570796327,942.4777961], 'Enter velocity averaged across the section. This does not calculate flow from pressure, or size pipes for code compliance.', fluid),
  t('materials', 'material-density', 'Density from Mass and Volume', 'Calculate bulk density from an object’s measured mass and volume.',
    [field('Mass', 'kg', 27, '≥0'), field('Volume', 'm³', .01, '+')], [out('Bulk density', 'kg/m³', 'ρ = m/V'), out('Bulk density', 'g/cm³', 'ρ(g/cm³) = ρ(kg/m³)/1,000')],
    ([mass,v]) => [mass/v,mass/v/1000], [2700,2.7], 'The supplied volume defines whether voids are included. The result is not a material identification or strength rating.', fluid),
  t('materials', 'linear-thermal-expansion', 'Linear Thermal Expansion Calculator', 'Estimate free length change using a linear thermal expansion coefficient.',
    [m('Original length', 2), field('Expansion coefficient', '1/K', .000012), field('Temperature change', 'K', 50)], [out('Length change', 'm', 'ΔL = α L₀ ΔT'), out('Final length', 'm', 'L = L₀ + ΔL')],
    ([len,a,dt]) => { const relative=a*dt; return Math.abs(relative) > .1 ? 'The linear formula is not suitable for a predicted length change greater than 10%.' : [len*relative,len*(1+relative)]; }, [.0012,2.0012], 'Assumes uniform temperature, small dimensional change, and free expansion without restraint. The 10% rejection is a sanity limit, not a guarantee of accuracy.', heat),
  t('materials', 'sensible-heat', 'Sensible Heat Calculator', 'Estimate heat added or removed when a material changes temperature without changing phase.',
    [field('Mass', 'kg', 2, '≥0'), field('Specific heat', 'J/(kg·K)', 4180, '+'), field('Temperature change', 'K', 5)], [out('Heat transferred', 'J', 'Q = m c ΔT')],
    ([mass,c,dt]) => [mass*c*dt], [41800], 'Assumes approximately constant specific heat and no phase change. A negative result denotes heat removed from the material.', heat),
  t('materials', 'phase-change-energy', 'Phase Change Energy Calculator', 'Estimate energy exchanged during a phase change using specific latent heat.',
    [field('Mass changing phase', 'kg', 2, '≥0'), field('Specific latent heat', 'kJ/kg', 334, '+')], [out('Heat magnitude', 'kJ', 'Q = m L')],
    ([mass,l]) => [mass*l], [668], 'Use a latent heat appropriate to the material and phase transition. Result is a magnitude; melting or evaporation absorbs heat, solidifying or condensing releases it.', heat),
  t('materials', 'ideal-gas-moles', 'Ideal Gas Amount Calculator', 'Estimate amount of gas in moles from absolute pressure, volume, and temperature.',
    [field('Absolute pressure', 'kPa', 100, '+'), field('Volume', 'L', 24.943387854, '+'), field('Absolute temperature', 'K', 300, '+')], [out('Amount of gas', 'mol', 'n = pV / (R T), R = 8.314462618 J/(mol·K)')],
    ([p,v,temp]) => [p*v/(8.314462618*temp)], [1], 'Applicable to dilute gas sufficiently far from condensation. kPa×L equals J. This is not a pressure-vessel sizing or safety tool.', gas),
  t('mechanical', 'dynamic-pressure', 'Dynamic Pressure Calculator', 'Calculate the dynamic pressure term from fluid density and relative speed.',
    [field('Fluid density', 'kg/m³', 1.2, '+'), field('Relative speed', 'm/s', 20, '≥0')], [out('Dynamic pressure', 'Pa', 'q = ρ v² / 2')],
    ([rho,v]) => [rho*v*v/2], [240], 'Enter local density and speed relative to the fluid. Dynamic pressure alone does not determine actual load or compressible stagnation pressure.', {title:'NASA Glenn — Dynamic Pressure',url:'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/dynamic-pressure-2/'}),
  t('materials', 'axial-stress', 'Axial Stress Calculator', 'Calculate average normal stress from a concentric axial force and a member cross-sectional area.',
    [{ label: 'Axial force', unit: 'N', value: 1000, units: [{ symbol: 'N', factor: 1 }, { symbol: 'kN', factor: 1000 }, { symbol: 'lbf', factor: 1112/250 }] },
     { label: 'Cross-sectional area', unit: 'm²', value: 0.0001, min: 0, exclusiveMin: true, units: [{ symbol: 'm²', factor: 1 }, { symbol: 'mm²', factor: 1e-6 }, { symbol: 'cm²', factor: 1e-4 }, { symbol: 'in²', factor: 0.00064516 }] }],
    [out('Average axial stress', 'MPa', 'σ = F / A'), out('Average axial stress', 'Pa', 'σ = F / A')],
    ([f,a]) => [f/a/1e6, f/a], [10, 1e7], 'Assumes a prismatic member loaded concentrically, with the force distributed uniformly over the cross-section and evaluated away from stress concentrations. Positive values denote tension and negative values compression. This is average normal stress, not a strength, buckling, or code-compliance check.', open('university-physics-volume-1', '12-3-stress-strain-and-elastic-modulus', 'Stress, Strain, and Elastic Modulus')),
  t('civil', 'trapezoid-area', 'Trapezoid Area Calculator', 'Find a trapezoid’s area, median width, and symmetric sloped side from its two bases and height.',
    [m('Top base a', 3), m('Bottom base b', 5), m('Height h', 2)],
    [out('Area', 'm²', 'Area = (a + b) h / 2'), out('Median width', 'm', 'm = (a + b) / 2'), out('Sloped side (isosceles)', 'm', 's = √(h² + ((b − a)/2)²)')],
    ([a,b,h]) => [(a+b)*h/2, (a+b)/2, Math.hypot(h,(b-a)/2)], [8, 4, 2.23606797749979], 'Bases and height must be positive. The sloped side assumes a symmetric (isosceles) trapezoid; for any other trapezoid it is not determined by the three inputs.', open('contemporary-mathematics', '10-4-polygons-perimeter-and-circumference', 'Polygons, Perimeter, and Circumference')),
] satisfies readonly CatalogTool[];
