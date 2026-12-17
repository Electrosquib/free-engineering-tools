import type { ToolContent } from './types';

export const mechanicalContent: Record<string, ToolContent> = {
  torque: {
    how: 'Torque is a force multiplied by the perpendicular distance from the pivot to the line of action of that force. The calculator multiplies the two magnitudes to give torque in newton-metres.',
    vars: [
      { sym: 'F', text: 'Force magnitude, in newtons.' },
      { sym: 'r⊥', text: 'Perpendicular moment arm from pivot to the force line, in metres.' },
      { sym: '|τ|', text: 'Torque magnitude, in newton-metres.' },
    ],
    origin: 'Archimedes’ lever is the oldest torque problem: give me a place to stand, he said, and I will move the Earth. The English word torque, from Latin torquere “to twist”, was introduced by James Thomson in 1884.',
  },
  'rotational-power': {
    how: 'Shaft power is torque multiplied by angular velocity, P = τω. The calculator reports it in watts and in mechanical horsepower.',
    vars: [
      { sym: 'τ', text: 'Shaft torque magnitude, in N·m.' },
      { sym: 'ω', text: 'Rotational speed, in rad/s.' },
      { sym: 'P', text: 'Shaft power, in watts and hp.' },
    ],
    origin: 'James Watt coined “horsepower” in 1769 to compare his steam engines with draft horses. The mechanical definition of 550 foot-pounds per second still sets the 745.7 W horsepower used here.',
  },
  'gear-ratio': {
    how: 'Dividing driven gear teeth by driving gear teeth gives the reduction ratio, and dividing input speed by that ratio gives output speed. A higher ratio means a slower, stronger output.',
    vars: [
      { sym: 'Ndriver', text: 'Teeth on the driving gear.' },
      { sym: 'Ndriven', text: 'Teeth on the driven gear.' },
      { sym: 'i', text: 'Reduction ratio, input speed to output speed.' },
      { sym: 'n_out', text: 'Driven gear speed magnitude, in rpm.' },
    ],
    origin: 'Gears are ancient: the Antikythera mechanism of the 2nd century BCE used gear trains to model the motions of the Sun and Moon. Tooth-count ratios were understood long before anyone wrote down the algebra.',
  },
  'rpm-angular-velocity': {
    how: 'Converts rotational speed between revolutions per minute and radians per second: multiply by 2π/60, or divide by it.',
    vars: [
      { sym: 'n', text: 'Rotational speed, in revolutions per minute.' },
      { sym: 'ω', text: 'Angular velocity, in radians per second.' },
    ],
    origin: '“Revolutions per minute” spread with steam engines, whose speed governors worked in rpm. James Watt’s centrifugal governor of 1788 regulated engine speed by feeding rpm back to the throttle.',
  },
  'mechanical-advantage': {
    how: 'The ideal mechanical advantage of a lever is the effort arm divided by the resistance arm: how many times the input force is multiplied, assuming an ideal frictionless lever.',
    vars: [
      { sym: 'reffort', text: 'Effort moment arm from the pivot, in metres.' },
      { sym: 'rresistance', text: 'Resistance moment arm from the pivot, in metres.' },
      { sym: 'IMA', text: 'Ideal mechanical advantage, a ratio.' },
    ],
    origin: 'Archimedes wrote on the lever around 250 BCE, and Simon Stevin in 1586 gave the modern proof that balance depends on force times distance from the pivot.',
  },
  'spring-rate': {
    how: 'Spring rate k is the force applied divided by the deflection it produced — how stiff the spring is, expressed in newtons per metre.',
    vars: [
      { sym: 'F', text: 'Applied force magnitude, in newtons.' },
      { sym: 'x', text: 'Deflection magnitude, in metres.' },
      { sym: 'k', text: 'Spring rate, in N/m.' },
    ],
    origin: 'Robert Hooke first published his spring law in 1676 as an anagram, “ceiiinosssttuv”, to hide it until he could claim priority. Two years later he revealed the plain Latin: ut tensio, sic vis — as the extension, so the force.',
  },
  'hookes-law': {
    how: 'Hooke’s law says the force a spring exerts is proportional and opposite to its displacement from rest: F = −kx. The minus sign means it always pulls back toward the unloaded length.',
    vars: [
      { sym: 'k', text: 'Spring rate, in N/m.' },
      { sym: 'x', text: 'Displacement from unloaded length, in metres.' },
      { sym: 'F', text: 'Restoring force, in newtons (negative pulls back).' },
    ],
    origin: 'Robert Hooke hid his famous law in the 1676 anagram “ceiiinosssttuv” and revealed it in 1678 as “ut tensio, sic vis”. His rival Newton’s laws soon gave the concept its modern force-and-acceleration form.',
  },
  'kinetic-energy': {
    how: 'Translational kinetic energy is half the mass times the square of the speed — the energy locked up in an object simply because it is moving.',
    vars: [
      { sym: 'm', text: 'Mass, in kilograms.' },
      { sym: 'v', text: 'Speed, in m/s.' },
      { sym: 'K', text: 'Translational kinetic energy, in joules.' },
    ],
    origin: 'The factor ½ in ½mv² settled a long dispute. In the 1740s Émilie du Châtelet showed that Willem ’s Gravesande’s lead-ball experiments — dents proportional to the square of speed — confirmed that “vis viva” grows with v².',
  },
  'potential-energy': {
    how: 'Near Earth’s surface, raising a mass by Δh adds gravitational potential energy mgΔh, where g is about 9.81 m/s² at sea level.',
    vars: [
      { sym: 'm', text: 'Mass, in kilograms.' },
      { sym: 'g', text: 'Gravitational acceleration, about 9.81 m/s².' },
      { sym: 'Δh', text: 'Height change, final minus initial, in metres.' },
      { sym: 'ΔU', text: 'Potential energy change, in joules.' },
    ],
    origin: 'The idea of stored gravitational energy follows from Newton’s gravity, but the phrase “potential energy” was coined by William Rankine in 1853 to name energy waiting in position rather than in motion.',
  },
  'centripetal-force': {
    how: 'An object moving in a circle at constant speed still accelerates toward the centre, with a = v²/r. Multiplying by mass gives the force needed to keep it turning.',
    vars: [
      { sym: 'm', text: 'Mass, in kilograms.' },
      { sym: 'v', text: 'Tangential speed, in m/s.' },
      { sym: 'r', text: 'Radius of the path, in metres.' },
      { sym: 'ac', text: 'Inward centripetal acceleration, in m/s².' },
      { sym: 'Fc', text: 'Inward force magnitude, in newtons.' },
    ],
    origin: 'Christiaan Huygens worked out in his 1673 Horologium Oscillatorium that a body in circular motion accelerates inward as v²/r — well before Newton’s Principia appeared in 1687.',
  },
  'moment-of-inertia': {
    how: 'For a cylinder rotating about its own axis, moment of inertia is ½m(r_outer² + r_inner²). The outer radius is the diameter over two; inner radius is zero for a solid cylinder.',
    vars: [
      { sym: 'm', text: 'Mass, in kilograms.' },
      { sym: 'router', text: 'Outer radius, in metres.' },
      { sym: 'rinner', text: 'Inner radius (0 for solid), in metres.' },
      { sym: 'I', text: 'Mass moment of inertia, in kg·m².' },
    ],
    origin: 'Leonhard Euler, sorting out how spinning and rolling bodies behave, introduced the moment of inertia in the 1730s and 1740s. It gave rotation its own analogue of mass.',
  },
  'hydraulic-cylinder-force': {
    how: 'Force from a hydraulic piston is the pressure difference across it multiplied by the area the pressure acts on.',
    vars: [
      { sym: 'pA, pB', text: 'Pressures on each side of the piston, in pascals.' },
      { sym: 'A', text: 'Effective area of the piston face, in m².' },
      { sym: 'F', text: 'Ideal force, in newtons.' },
    ],
    origin: 'Blaise Pascal showed in the 1650s that pressure in a fluid is transmitted equally in every direction. Joseph Bramah’s 1795 hydraulic press turned that insight into machines that could squeeze with enormous force.',
  },
  'belt-speed': {
    how: 'Belt speed is pulley surface speed: angular velocity times the pitch diameter divided by two.',
    vars: [
      { sym: 'D', text: 'Pulley pitch diameter, in metres.' },
      { sym: 'ω', text: 'Pulley rotational speed, in rad/s.' },
      { sym: 'v', text: 'Belt speed, in m/s.' },
    ],
    origin: 'Flat leather belts drove whole factories through line shafts in the Industrial Revolution, and pulley diameters set every machine speed on the floor. Maximum belt speed still limits V-belt and conveyor drive design.',
  },
  'dynamic-pressure': {
    how: 'Dynamic pressure is the pressure a flowing fluid would produce if brought to rest: ½ρv². It is the pressure an aircraft’s pitot tube measures to work out airspeed.',
    vars: [
      { sym: 'ρ', text: 'Fluid density, in kg/m³.' },
      { sym: 'v', text: 'Speed relative to the fluid, in m/s.' },
      { sym: 'q', text: 'Dynamic pressure, in pascals.' },
    ],
    origin: 'Daniel Bernoulli’s 1738 Hydrodynamica set out how pressure falls where speed rises, the principle behind the pitot tube and the aeroplane airspeed indicator that measures q today.',
  },
  'cantilever-deflection': {
    how: 'Applies the linear-elastic beam formula to find the tip deflection of a uniform cantilever carrying a point load at its free end, in millimetres and metres.',
    vars: [
      { sym: 'F', text: 'Point load applied at the free end, in newtons.' },
      { sym: 'L', text: 'Span from the fixed support to the free end, in metres.' },
      { sym: 'E', text: 'Young’s modulus of the beam material, in gigapascals.' },
      { sym: 'I', text: 'Second moment of area about the bending axis, in mm⁴.' },
      { sym: 'δ', text: 'Tip deflection, in millimetres and metres.' },
    ],
    origin: 'Galileo’s 1638 Discorsi reasoned about breaking beams but misread where the stress peaks. Jacob Bernoulli and later Euler built the correct elastic-beam theory in the 1700s, yielding the formula still used for cantilevers.',
  },
};
