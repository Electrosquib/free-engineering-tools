import type { CatalogTool } from './types';

export type Ref = CatalogTool['reference'];

/** Wikipedia source reference (articles verified against the MediaWiki API). */
export const W = (article: string, label = article.replaceAll('_', ' ')): Ref => ({
  title: `Wikipedia — ${label}`,
  url: `https://en.wikipedia.org/wiki/${article}`,
});

/** References reused from the hand-written catalog and earlier batches (all verified reachable). */
export const R = {
  nistConv: { title: 'NIST Guide to the SI — Conversion Factors', url: 'https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors' },
  binary: { title: 'NIST — Prefixes for Binary Multiples', url: 'https://physics.nist.gov/cuu/Units/binary.html' },
  schneider: { title: 'Schneider Electric — Definition of Reactive Power', url: 'https://www.electrical-installation.org/enwiki/Definition_of_reactive_power' },
  heat: { title: 'OpenStax — Temperature and Heat (Key Equations)', url: 'https://openstax.org/books/university-physics-volume-2/pages/1-key-equations' },
  fluid: { title: 'OpenStax — Fluid Mechanics (Key Equations)', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-key-equations' },
  need: { title: 'The NEED Project — Measuring Electricity', url: 'https://www1.eere.energy.gov/education/pdfs/basics_intermediateenergyinfobook.pdf#page=42' },
  afdc: { title: 'U.S. DOE Alternative Fuels Data Center — EV charging equipment and charging time', url: 'https://afdc.energy.gov/fuels/electricity-stations' },
  tiInverting: { title: 'Texas Instruments — Inverting Amplifier Circuit', url: 'https://www.ti.com/lit/an/sboa270c/sboa270c.pdf' },
  tiNonInverting: { title: 'Texas Instruments — Non-Inverting Amplifier Circuit', url: 'https://www.ti.com/lit/an/sboa271a/sboa271a.pdf' },
  tiDiff: { title: 'Texas Instruments — Difference Amplifier Circuit', url: 'https://www.ti.com/lit/an/sboa274a/sboa274a.pdf' },
  hmcFilter: { title: 'Harvey Mudd College — First-order system as a filter', url: 'https://pages.hmc.edu/ruye/e84/lectures/ch3/node17.html' },
  tiNe555: { title: 'Texas Instruments — NE555 Precision Timers', url: 'https://www.ti.com/lit/ds/symlink/ne555.pdf' },
  ituDecibel: { title: 'ITU-R V.574-5: Use of the decibel and the neper in telecommunications', url: 'https://www.itu.int/dms_pubrec/itu-r/rec/v/R-REC-V.574-5-201508-I%21%21PDF-E.pdf#page=7' },
  ituDiffraction: { title: 'ITU-R P.526-12: Propagation by diffraction', url: 'https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.526-12-201202-S%21%21PDF-E.pdf#page=4' },
  analogLink: { title: 'Analog Devices — Radio Link-Budget Calculations for ISM-RF Products', url: 'https://www.analog.com/en/resources/technical-articles/radio-linkbudget-calculations-for-ismrf-products.html' },
  analogLna: { title: 'Analog Devices — Improving Receiver Sensitivity with External LNA', url: 'https://analog.com/media/en/technical-documentation/tech-articles/improving-receiver-sensitivity-with-external-lna.pdf' },
  analogAdc: { title: 'Analog Devices MT-001 — Ideal ADC Quantization Noise', url: 'https://www.analog.com/media/en/training-seminars/tutorials/MT-001.pdf' },
  keysight: { title: 'Keysight — Reflection Measurements', url: 'https://helpfiles.keysight.com/csg/m9485a/tutorials/reflection_measurements.htm' },
  arrl: { title: 'ARRL: Transmitting and Receiving Devices — Types of Antennas', url: 'https://www.arrl.org/files/file/LabHandbook/RLH%20Unit%204.pdf#page=12' },
  pvpmc: { title: 'Sandia PV Performance Modeling Collaborative — Performance Ratio', url: 'https://pvpmc.sandia.gov/modeling-guide/5-ac-system-output/pv-performance-metrics/performance-ratio/' },
  doePv: { title: 'U.S. DOE — Simple Photovoltaic Economic Calculations', url: 'https://www1.eere.energy.gov/solar/pdfs/simple_pv_economic_calculations_mi.pdf' },
  battery402: { title: 'Battery University — BU-402: What Is C-rate?', url: 'https://batteryuniversity.com/article/bu-402-what-is-c-rate' },
  energizer: { title: 'Energizer — NiMH Battery Chargers Handbook', url: 'https://data.energizer.com/pdfs/charger_appman.pdf' },
  faa: { title: 'FAA — Battery energy, voltage and charge capacity relationship', url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries' },
  tiNe555b: { title: 'Texas Instruments — NE555 Precision Timers', url: 'https://www.ti.com/lit/ds/symlink/ne555.pdf' },
  sandiaRydh: { title: 'Rydh — Energy Analysis of Batteries in Photovoltaic Systems', url: 'https://www.sandia.gov/files/ess/EESAT/2003_papers/Rydh.pdf' },
  vertiv: { title: 'Vertiv Liebert GXE User Guide — Battery Run Times by Load', url: 'https://www.vertiv.com/4a2d0a/globalassets/shared/liebert-gxe-ups-1-3kva-user-guide-sl-71224---en.pdf#page=51' },
  openstaxNull: { title: 'OpenStax — College Physics 2e: Null Measurements', url: 'https://openstax.org/books/college-physics-2e/pages/21-5-null-measurements' },
  openstaxEmf: { title: 'OpenStax — Electromotive Force: Terminal Voltage', url: 'https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage' },
  openstaxRc: { title: 'OpenStax — RC Circuits', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits' },
  openstaxRl: { title: 'OpenStax — RL Circuits', url: 'https://openstax.org/books/university-physics-volume-2/pages/14-4-rl-circuits' },
  openstaxCap: { title: 'OpenStax — Energy Stored in a Capacitor', url: 'https://openstax.org/books/university-physics-volume-2/pages/8-3-energy-stored-in-a-capacitor' },
  openstaxPascal: { title: 'OpenStax — Pascal’s Principle and Hydraulics', url: 'https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics' },
  openstaxTorque: { title: 'OpenStax — Torque', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-6-torque' },
  openstaxRotPower: { title: 'OpenStax — Work and Power for Rotational Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion' },
  openstaxShm: { title: 'OpenStax — Simple Harmonic Motion', url: 'https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion' },
  openstaxMachines: { title: 'OpenStax Physics — Simple Machines', url: 'https://openstax.org/books/physics/pages/9-3-simple-machines' },
  openstaxCentripetal: { title: 'OpenStax University Physics — Centripetal Force', url: 'https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force' },
  openstaxKe: { title: 'OpenStax University Physics — Kinetic Energy', url: 'https://openstax.org/books/university-physics-volume-1/pages/7-2-kinetic-energy' },
  openstaxPe: { title: 'OpenStax University Physics — Potential Energy of a System', url: 'https://openstax.org/books/university-physics-volume-1/pages/8-1-potential-energy-of-a-system' },
} satisfies Record<string, Ref>;
