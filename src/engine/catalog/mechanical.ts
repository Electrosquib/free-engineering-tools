import type { CatalogTool } from './types';

const lengthUnits = [{ symbol: 'm', factor: 1 }, { symbol: 'cm', factor: 0.01 }, { symbol: 'mm', factor: 0.001 }] as const;

const radiansPerSecondPerRpm = 2 * Math.PI / 60;
const angularSpeedUnits = [{ symbol: 'rad/s', factor: 1 }, { symbol: 'rpm', factor: radiansPerSecondPerRpm }] as const;

export const mechanical: readonly CatalogTool[] = [
  {
    slug: 'torque', title: 'Torque Calculator', category: 'mechanical',
    description: 'Calculate the torque magnitude from a force and its perpendicular moment arm.',
    fields: [
      { label: 'Force magnitude', unit: 'N', value: 80, min: 0 },
      { label: 'Perpendicular moment arm', unit: 'm', value: 0.25, min: 0, units: lengthUnits },
    ],
    outputs: [{ label: 'Torque magnitude', unit: 'N·m', formula: '|τ| = F × r⊥' }],
    solve: ([force, arm]) => [force * arm], example: [20],
    assumptions: 'Measure the shortest distance from the pivot to the force’s line of action in the plane of rotation. The result gives magnitude, not direction.',
    reference: { title: 'OpenStax University Physics — Torque', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-6-torque' },
    keywords: ['moment arm', 'lever arm'],
  },
  {
    slug: 'rotational-power', title: 'Rotational Power and Motor Horsepower Calculator', category: 'mechanical',
    description: 'Calculate mechanical shaft power in watts and mechanical horsepower from torque and rotational speed.',
    fields: [
      { label: 'Shaft torque magnitude', unit: 'N·m', value: 50, min: 0 },
      { label: 'Rotational speed', unit: 'rad/s', value: 30, min: 0, units: angularSpeedUnits },
    ],
    outputs: [
      { label: 'Shaft power', unit: 'W', formula: 'P = τ × ω' },
      { label: 'Shaft power', unit: 'hp', formula: 'P(hp) = P(W) / 745.6999' },
    ],
    solve: ([torque, speed]) => {
      const watts = torque * speed;
      return [watts, watts / 745.6999];
    },
    example: [1500, 2.0115330577354245],
    assumptions: 'Torque acts in the direction of rotation. Calculates shaft output only, not electrical input, required motor rating or capacity. Uses U.S. mechanical horsepower (550 ft·lbf/s; NIST SP 811), not metric horsepower.',
    reference: { title: 'OpenStax University Physics — Work and Power for Rotational Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion' },
    keywords: ['motor horsepower', 'shaft power', 'rpm', 'mechanical horsepower'],
  },
  {
    slug: 'gear-ratio', title: 'Gear Ratio Calculator', category: 'mechanical',
    description: 'Calculate the reduction ratio and output speed magnitude for a single pair of meshing gears.',
    fields: [
      { label: 'Driving gear teeth', unit: '', value: 20, min: 1, max: Number.MAX_SAFE_INTEGER, integer: true },
      { label: 'Driven gear teeth', unit: '', value: 50, min: 1, max: Number.MAX_SAFE_INTEGER, integer: true },
      { label: 'Driving gear speed', unit: 'rpm', value: 1200, min: 0 },
    ],
    outputs: [
      { label: 'Reduction ratio (input speed : output speed)', unit: ':1', formula: 'i = N_driven / N_driver' },
      { label: 'Driven gear speed magnitude', unit: 'rpm', formula: 'n_out = n_in / i' },
    ],
    solve: ([driver, driven, rpm]) => {
      const ratio = driven / driver;
      return [ratio, rpm / ratio];
    },
    example: [2.5, 480],
    assumptions: 'One ideal external gear pair; its gears rotate in opposite directions. Only speed magnitudes are reported. This does not check tooth geometry, loads or compatibility.',
    reference: { title: 'KHK Gear Nomenclature — Speed Ratio of Gears', url: 'https://khkgears.net/new/gear_knowledge/gear-nomenclature/speed-ratio.html' },
    keywords: ['speed reduction', 'driven gear', 'gear teeth'],
  },
  {
    slug: 'rpm-angular-velocity', title: 'RPM to Angular Velocity Converter', category: 'mechanical',
    description: 'Convert between revolutions per minute and radians per second in either direction.',
    fields: [{ label: 'Angular velocity', unit: 'rad/s', value: 10, units: angularSpeedUnits }],
    outputs: [
      { label: 'Angular velocity', unit: 'rad/s', formula: 'ω = n × 2π / 60' },
      { label: 'Rotational rate', unit: 'rpm', formula: 'n = ω × 60 / (2π)' },
    ],
    solve: ([speed]) => [speed, speed / radiansPerSecondPerRpm],
    example: [10, 95.4929658551372],
    assumptions: 'One revolution is 2π radians and one minute is 60 seconds. The sign follows the chosen positive direction of rotation.',
    reference: { title: 'OpenStax University Physics — Rotational Variables', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-1-rotational-variables' },
    keywords: ['angular velocity to rpm', 'rad/s to rpm', 'rpm to rad/s'],
  },
  {
    slug: 'mechanical-advantage', title: 'Ideal Lever Mechanical Advantage Calculator', category: 'mechanical',
    description: 'Calculate the ideal force ratio of a lever from its effort and resistance moment arms.',
    fields: [
      { label: 'Effort moment arm', unit: 'm', value: 0.9, min: 0, exclusiveMin: true, units: lengthUnits },
      { label: 'Resistance moment arm', unit: 'm', value: 0.3, min: 0, exclusiveMin: true, units: lengthUnits },
    ],
    outputs: [{ label: 'Ideal mechanical advantage', unit: '', formula: 'IMA = r_effort / r_resistance' }],
    solve: ([effort, resistance]) => [effort / resistance], example: [3],
    assumptions: 'Static balance with perpendicular moment arms, a rigid massless lever and a frictionless pivot. This ratio is not an allowable load or an equipment rating.',
    reference: { title: 'OpenStax Physics — Simple Machines', url: 'https://openstax.org/books/physics/pages/9-3-simple-machines' },
    keywords: ['lever ratio', 'force multiplication', 'fulcrum'],
  },
  {
    slug: 'spring-rate', title: 'Spring Rate Calculator', category: 'mechanical',
    description: 'Find the stiffness of an ideal linear spring from the force applied and resulting change in length.',
    fields: [
      { label: 'Applied force magnitude', unit: 'N', value: 30, min: 0, exclusiveMin: true },
      { label: 'Deflection magnitude', unit: 'm', value: 0.02, min: 0, exclusiveMin: true, units: lengthUnits },
    ],
    outputs: [{ label: 'Spring rate', unit: 'N/m', formula: 'k = |F| / |x|' }],
    solve: ([force, deflection]) => [force / deflection], example: [1500],
    assumptions: 'Use the static force and deflection from the unloaded length of an unpreloaded spring in its linear elastic range. This does not calculate spring geometry, safe loads or allowable travel.',
    reference: { title: 'OpenStax University Physics — Simple Harmonic Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion' },
    keywords: ['spring stiffness', 'spring constant', 'force per deflection'],
  },
  {
    slug: 'hookes-law', title: 'Hooke’s Law Calculator', category: 'mechanical',
    description: 'Calculate the signed restoring force of a linear spring from its stiffness and displacement.',
    fields: [
      { label: 'Spring rate', unit: 'N/m', value: 200, min: 0, exclusiveMin: true },
      { label: 'Displacement from unloaded length', unit: 'm', value: 0.05, units: lengthUnits },
    ],
    outputs: [{ label: 'Restoring force', unit: 'N', formula: 'F = −k × x' }],
    solve: ([rate, displacement]) => [displacement === 0 ? 0 : -rate * displacement], example: [-10],
    assumptions: 'One-dimensional motion within the linear elastic range of an unpreloaded spring. Positive displacement is extension. Restoring force always opposes displacement.',
    reference: { title: 'OpenStax University Physics — Simple Harmonic Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion' },
    keywords: ['spring force', 'linear spring', 'Hooke force'],
  },
  {
    slug: 'kinetic-energy', title: 'Kinetic Energy Calculator', category: 'mechanical',
    description: 'Calculate translational kinetic energy from mass and speed.',
    fields: [
      { label: 'Mass', unit: 'kg', value: 2.5, min: 0, exclusiveMin: true },
      { label: 'Speed', unit: 'm/s', value: 8, min: 0 },
    ],
    outputs: [{ label: 'Translational kinetic energy', unit: 'J', formula: 'K = ½mv²' }],
    solve: ([mass, speed]) => [0.5 * mass * speed * speed], example: [80],
    assumptions: 'Classical, nonrelativistic motion. This result excludes rotational kinetic energy and uses the speed relative to the selected frame of reference.',
    reference: { title: 'OpenStax University Physics — Kinetic Energy', url: 'https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy' },
  },
  {
    slug: 'potential-energy', title: 'Gravitational Potential Energy Calculator', category: 'mechanical',
    description: 'Calculate the change in gravitational potential energy from mass and vertical height change.',
    fields: [
      { label: 'Mass', unit: 'kg', value: 3.5, min: 0, exclusiveMin: true },
      { label: 'Height change (final minus initial)', unit: 'm', value: 2, units: lengthUnits },
      { label: 'Gravitational acceleration magnitude', unit: 'm/s²', value: 9.80665, min: 0 },
    ],
    outputs: [{ label: 'Potential energy change', unit: 'J', formula: 'ΔU = mgΔh' }],
    solve: ([mass, heightChange, gravity]) => [mass * gravity * heightChange], example: [68.64655],
    assumptions: 'Gravity is uniform over the height change. Height is positive upward. The default is standard gravity (NIST SP 811), not the local value at every location.',
    reference: { title: 'OpenStax University Physics — Potential Energy of a System', url: 'https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system' },
    keywords: ['gravitational potential energy', 'mgh', 'height'],
  },
  {
    slug: 'centripetal-force', title: 'Centripetal Force Calculator', category: 'mechanical',
    description: 'Calculate the inward force and acceleration for circular motion from mass, tangential speed and radius.',
    fields: [
      { label: 'Mass', unit: 'kg', value: 2, min: 0, exclusiveMin: true },
      { label: 'Tangential speed', unit: 'm/s', value: 5, min: 0 },
      { label: 'Path radius', unit: 'm', value: 0.5, min: 0, exclusiveMin: true, units: lengthUnits },
    ],
    outputs: [
      { label: 'Inward force magnitude', unit: 'N', formula: 'F_c = ma_c' },
      { label: 'Inward acceleration magnitude', unit: 'm/s²', formula: 'a_c = v² / r' },
    ],
    solve: ([mass, speed, radius]) => {
      const acceleration = (speed / radius) * speed;
      return [mass * acceleration, acceleration];
    },
    example: [100, 50],
    assumptions: 'The result is the inward component of the net force, not an additional force or a load rating. It excludes tangential acceleration.',
    reference: { title: 'OpenStax University Physics — Centripetal Force', url: 'https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force' },
    keywords: ['radial acceleration', 'circular motion'],
  },
  {
    slug: 'moment-of-inertia', title: 'Cylinder Mass Moment of Inertia Calculator', category: 'mechanical',
    description: 'Calculate the mass moment of inertia of a solid or hollow cylinder about its central axis.',
    fields: [
      { label: 'Mass', unit: 'kg', value: 8, min: 0, exclusiveMin: true },
      { label: 'Outer radius', unit: 'm', value: 0.5, min: 0, exclusiveMin: true, units: lengthUnits },
      { label: 'Inner radius (0 for solid)', unit: 'm', value: 0.25, min: 0, units: lengthUnits },
    ],
    outputs: [{ label: 'Mass moment of inertia', unit: 'kg·m²', formula: 'I = ½m(r_outer² + r_inner²)' }],
    solve: ([mass, outer, inner]) => {
      if (inner >= outer) return 'The inner radius must be smaller than the outer radius.';
      return [0.5 * mass * outer * outer + 0.5 * mass * inner * inner];
    },
    example: [1.25],
    assumptions: 'Uniform density with a concentric bore, if present. The rotation axis is the cylinder’s longitudinal centerline. This is not the area moment of inertia used in beam calculations.',
    reference: { title: 'University of Illinois Mechanics Reference — Moments of Inertia', url: 'https://mechref.engr.illinois.edu/dyn/rem.html' },
    keywords: ['annular cylinder', 'rotational inertia', 'solid disk', 'hollow cylinder'],
  },
  {
    slug: 'hydraulic-cylinder-force', title: 'Ideal Hydraulic Piston Force Calculator', category: 'mechanical',
    description: 'Calculate the theoretical pressure force on a piston with equal effective areas on both sides.',
    fields: [
      { label: 'Pressure difference (side A minus side B)', unit: 'Pa', value: 200000, units: [
        { symbol: 'Pa', factor: 1 }, { symbol: 'kPa', factor: 1e3 }, { symbol: 'MPa', factor: 1e6 },
      ] },
      { label: 'Effective area of each face', unit: 'm²', value: 0.002, min: 0, exclusiveMin: true, units: [
        { symbol: 'm²', factor: 1 }, { symbol: 'cm²', factor: 1e-4 }, { symbol: 'mm²', factor: 1e-6 },
      ] },
    ],
    outputs: [{ label: 'Ideal pressure force', unit: 'N', formula: 'F = (p_A − p_B)A' }],
    solve: ([pressureDifference, area]) => [pressureDifference * area], example: [400],
    assumptions: 'Both effective areas are equal and pressure is uniform on each face. Positive force points from side A to side B. Ignores seal friction and is not valid for unequal faces on a single-rod cylinder. Not for lifting, load ratings or equipment selection.',
    reference: { title: 'OpenStax University Physics — Pascal’s Principle and Hydraulics', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics' },
    keywords: ['hydraulic cylinder force', 'Pascal’s principle', 'differential pressure'],
  },
  {
    slug: 'belt-speed', title: 'Belt Speed Calculator', category: 'mechanical',
    description: 'Calculate the ideal linear belt speed from pulley pitch diameter and rotational speed.',
    fields: [
      { label: 'Pulley pitch diameter', unit: 'm', value: 0.25, min: 0, exclusiveMin: true, units: lengthUnits },
      { label: 'Pulley rotational speed', unit: 'rad/s', value: 10, min: 0, units: angularSpeedUnits },
    ],
    outputs: [{ label: 'Belt speed', unit: 'm/s', formula: 'v = ωD / 2' }],
    solve: ([diameter, speed]) => [(diameter / 2) * speed], example: [1.25],
    assumptions: 'The belt does not slip. Use the effective pitch diameter at the belt pitch line, not necessarily the outside pulley diameter. This does not determine a safe operating speed.',
    reference: { title: 'OpenStax University Physics — Rotational Variables', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-1-rotational-variables' },
    keywords: ['pulley speed', 'linear belt velocity', 'pitch diameter'],
  },
  {
    slug: 'cantilever-deflection', title: 'Cantilever Beam Tip Deflection Calculator', category: 'mechanical',
    description: 'Calculate the tip deflection of a uniform cantilever beam carrying a point load at its free end.',
    fields: [
      { label: 'Point load at free end', unit: 'N', value: 100, min: 0, units: [{ symbol: 'N', factor: 1 }, { symbol: 'kN', factor: 1000 }, { symbol: 'lbf', factor: 1112 / 250 }] },
      { label: 'Cantilever length', unit: 'm', value: 1, min: 0, exclusiveMin: true, units: [{ symbol: 'm', factor: 1 }, { symbol: 'mm', factor: 0.001 }, { symbol: 'ft', factor: 0.3048 }] },
      { label: 'Young’s modulus E', unit: 'GPa', value: 200, min: 0, exclusiveMin: true, units: [{ symbol: 'GPa', factor: 1 }, { symbol: 'MPa', factor: 0.001 }, { symbol: 'Pa', factor: 1e-9 }] },
      { label: 'Second moment of area I', unit: 'mm⁴', value: 10000, min: 0, exclusiveMin: true, units: [{ symbol: 'mm⁴', factor: 1 }, { symbol: 'cm⁴', factor: 1e4 }, { symbol: 'm⁴', factor: 1e12 }, { symbol: 'in⁴', factor: 416231.4256 }] },
    ],
    outputs: [
      { label: 'Tip deflection', unit: 'mm', formula: 'δ = F L³ / (3 E I)' },
      { label: 'Tip deflection', unit: 'm', formula: 'δ = F L³ / (3 E I)' },
    ],
    solve: ([force, length, modulus, inertia]) => {
      const delta = force * length ** 3 / (3 * modulus * 1e9 * inertia * 1e-12);
      if (delta > length / 10) return 'Deflection exceeds span/10 — outside the small-deflection linear range.';
      return [delta * 1000, delta];
    },
    example: [16.666666666666668, 0.016666666666666666],
    assumptions: 'Linear-elastic, prismatic beam under a single point load at the free end, with no twist and no self-weight. Valid only for small deflections (rejected above span/10). Not a strength, fatigue, buckling, or structural code check.',
    reference: { title: 'The Engineering ToolBox — Cantilever Beam Calculations', url: 'https://www.engineeringtoolbox.com/cantilever-beams-d_1848.html' },
    keywords: ['cantilever', 'beam deflection', 'stiffness', 'elastic deflection'],
  },
];
