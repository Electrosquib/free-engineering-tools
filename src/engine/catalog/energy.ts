import type { CatalogTool } from './types';

export const energy: readonly CatalogTool[] = [
  {
    slug: 'battery-capacity', title: 'Battery Capacity Calculator', category: 'energy',
    description: 'Estimate the usable battery capacity needed for a target runtime.',
    fields: [
      { label: 'Average battery current', unit: 'A', value: 0.25, min: 0, units: [{ symbol: 'A', factor: 1 }, { symbol: 'mA', factor: 0.001 }] },
      { label: 'Target runtime', unit: 'h', value: 10, min: 0, units: [{ symbol: 'h', factor: 1 }, { symbol: 'min', factor: 1 / 60 }] },
    ],
    outputs: [{ label: 'Required usable capacity', unit: 'Ah', formula: 'Capacity = average battery current × runtime' }],
    solve: ([current, hours]) => [current * hours], example: [2.5],
    assumptions: 'Use average current measured or estimated at the battery, including standby draw and converter losses. The result is usable capacity at that load, not a nameplate rating or a battery recommendation.',
    reference: { title: 'Texas Instruments — Measuring CC13xx and CC26xx Current Consumption, equation 5', url: 'https://www.ti.com/lit/an/swra478d/swra478d.pdf#page=24' },
    keywords: ['battery Ah', 'amp-hour requirement'],
  },
  {
    slug: 'battery-pack-configuration', title: 'Nominal Battery Pack Configuration Calculator', category: 'energy',
    description: 'Compare theoretical voltage, capacity, and energy for a specified count of identical cells in series and parallel.',
    fields: [
      { label: 'Nominal cell voltage', unit: 'V', value: 3.6, min: 0, exclusiveMin: true },
      { label: 'Rated cell capacity', unit: 'Ah', value: 2.5, min: 0, exclusiveMin: true },
      { label: 'Series cells per string', unit: 'cells', value: 4, min: 1, integer: true },
      { label: 'Parallel strings', unit: 'strings', value: 2, min: 1, integer: true },
    ],
    outputs: [
      { label: 'Nominal pack voltage', unit: 'V', formula: 'Pack voltage = cell voltage × series cells per string' },
      { label: 'Nominal pack capacity', unit: 'Ah', formula: 'Pack capacity = cell capacity × parallel strings' },
      { label: 'Nominal pack energy', unit: 'Wh', formula: 'Pack energy = nominal pack voltage × nominal pack capacity' },
      { label: 'Total cell count', unit: 'cells', formula: 'Cell count = series cells per string × parallel strings' },
    ],
    solve: ([voltage, capacity, series, parallel]) => {
      const count = series * parallel;
      if (!Number.isSafeInteger(count)) return 'Total cell count exceeds the exact integer range.';
      const packVoltage = voltage * series;
      const packCapacity = capacity * parallel;
      return [packVoltage, packCapacity, packVoltage * packCapacity, count];
    },
    example: [14.4, 5, 72, 8],
    assumptions: 'Nominal arithmetic for identical ideal cells only. Voltage and usable energy under load will differ. Does not choose a configuration, assess compatibility, specify current limits, or provide assembly, wiring, protection or charging guidance.',
    reference: { title: 'OpenStax — Electromotive Force: Terminal Voltage (series and parallel cells)', url: 'https://openstax.org/books/college-physics-2e/pages/21-2-electromotive-force-terminal-voltage' },
    keywords: ['series parallel battery', 'nominal pack voltage'],
  },
  {
    slug: 'battery-charging-time', title: 'Battery Charging Time Calculator', category: 'energy',
    description: 'Estimate how long an approved charger takes to add charge between two battery charge levels.',
    fields: [
      { label: 'Usable battery capacity', unit: 'Ah', value: 4, min: 0, exclusiveMin: true },
      { label: 'Starting state of charge', unit: '%', value: 25, min: 0, max: 100 },
      { label: 'Target state of charge', unit: '%', value: 75, min: 0, max: 100 },
      { label: 'Average rate of charge stored', unit: 'A', value: 0.8, min: 0, exclusiveMin: true },
    ],
    outputs: [{ label: 'Estimated charging time', unit: 'h', formula: 'Time = usable capacity × (target % − starting %) / 100 / average net charge rate' }],
    solve: ([capacity, start, target, netRate]) => target < start
      ? 'Target state of charge cannot be below the starting state of charge.'
      : [capacity * ((target - start) / 100) / netRate],
    example: [2.5],
    assumptions: 'Use a measured or manufacturer-supported average rate of charge actually stored over the selected interval, not the maximum adapter or charger current. Averages must account for losses, taper, and pauses. Does not choose current limits, voltages or a charging method.',
    reference: { title: 'Energizer — NiMH Battery Chargers Handbook (capacity, charge rate and charging time)', url: 'https://data.energizer.com/pdfs/charger_appman.pdf' },
    keywords: ['charge duration', 'state of charge'],
  },
  {
    slug: 'battery-energy', title: 'Battery Energy Calculator', category: 'energy',
    description: 'Estimate the nominal energy of a battery from its rated voltage and capacity.',
    fields: [
      { label: 'Nominal battery voltage', unit: 'V', value: 48, min: 0, exclusiveMin: true },
      { label: 'Rated battery capacity', unit: 'Ah', value: 20, min: 0, units: [{ symbol: 'Ah', factor: 1 }, { symbol: 'mAh', factor: 0.001 }] },
    ],
    outputs: [
      { label: 'Nominal energy', unit: 'Wh', formula: 'Energy (Wh) = nominal voltage × rated capacity' },
      { label: 'Nominal energy', unit: 'kWh', formula: 'Energy (kWh) = energy (Wh) / 1000' },
    ],
    solve: ([voltage, capacity]) => {
      const wattHours = voltage * capacity;
      return [wattHours, wattHours / 1000];
    },
    example: [960, 0.96],
    assumptions: 'A nameplate estimate, not usable energy under load. Voltage changes during discharge, and cutoffs, temperature and load affect delivered energy.',
    reference: { title: 'FAA — Calculating a battery watt-hour rating', url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries' },
    keywords: ['stored energy', 'battery Wh', 'battery kWh'],
  },
  {
    slug: 'watt-hours-to-amp-hours', title: 'Watt-hours to Amp-hours Calculator', category: 'energy',
    description: 'Convert watt-hours to amp-hours at a specified voltage.',
    fields: [
      { label: 'Energy', unit: 'Wh', value: 120, min: 0, units: [{ symbol: 'Wh', factor: 1 }, { symbol: 'kWh', factor: 1000 }] },
      { label: 'Voltage', unit: 'V', value: 12, min: 0, exclusiveMin: true },
    ],
    outputs: [{ label: 'Charge capacity', unit: 'Ah', formula: 'Charge capacity = energy / voltage' }],
    solve: ([wattHours, voltage]) => [wattHours / voltage], example: [10],
    assumptions: 'Use a constant voltage or the nominal voltage for a nameplate comparison. Amp-hours alone do not specify energy.',
    reference: { title: 'FAA — Battery energy, voltage and charge capacity relationship', url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries' },
    keywords: ['Wh to Ah', 'kWh to Ah'],
  },
  {
    slug: 'amp-hours-to-watt-hours', title: 'Amp-hours to Watt-hours Calculator', category: 'energy',
    description: 'Convert amp-hours or milliamp-hours to watt-hours at a specified voltage.',
    fields: [
      { label: 'Charge capacity', unit: 'Ah', value: 10, min: 0, units: [{ symbol: 'Ah', factor: 1 }, { symbol: 'mAh', factor: 0.001 }] },
      { label: 'Voltage', unit: 'V', value: 12, min: 0, exclusiveMin: true },
    ],
    outputs: [{ label: 'Energy', unit: 'Wh', formula: 'Energy = charge capacity × voltage' }],
    solve: ([ampHours, voltage]) => [ampHours * voltage], example: [120],
    assumptions: 'Use a constant voltage or nominal voltage for a nameplate estimate. For varying voltage, actual energy depends on the discharge profile.',
    reference: { title: 'FAA — Calculating a battery watt-hour rating', url: 'https://www.faa.gov/hazmat/packsafe/lithium-batteries' },
    keywords: ['Ah to Wh', 'mAh to Wh'],
  },
  {
    slug: 'solar-panel-energy-production', title: 'Solar Panel Energy Production Calculator', category: 'energy',
    description: 'Estimate daily AC energy from a solar panel or array using its DC rating, peak sun hours, and a performance factor.',
    fields: [
      { label: 'Rated DC solar power', unit: 'kW', value: 0.4, min: 0, units: [{ symbol: 'kW', factor: 1 }, { symbol: 'W', factor: 0.001 }] },
      { label: 'Peak sun hours in the panel plane', unit: 'h/day', value: 5, min: 0 },
      { label: 'Net AC performance factor', unit: '%', value: 80, min: 0, max: 100 },
    ],
    outputs: [{ label: 'Estimated daily AC energy', unit: 'kWh/day', formula: 'Daily AC energy = DC power rating × peak sun hours × performance factor / 100' }],
    solve: ([power, sun, performance]) => [power * (performance / 100) * sun], example: [1.6],
    assumptions: 'Peak sun hours are equivalent hours at 1 kW/m² on the panel plane, not daylight duration. The input factor is a 0–100% net derate for temperature, shading, soiling and conversion losses; this calculator does not model them or predict a site-specific yield.',
    reference: { title: 'Sandia PV Performance Modeling Collaborative — Performance Ratio', url: 'https://pvpmc.sandia.gov/modeling-guide/5-ac-system-output/pv-performance-metrics/performance-ratio/' },
    keywords: ['photovoltaic', 'peak sun hours', 'PV yield'],
  },
  {
    slug: 'solar-array-sizing', title: 'Solar Array Energy Sizing Calculator', category: 'energy',
    description: 'Estimate the DC nameplate power needed to meet a daily AC energy target.',
    fields: [
      { label: 'Daily AC energy target', unit: 'kWh/day', value: 16, min: 0 },
      { label: 'Peak sun hours in the panel plane', unit: 'h/day', value: 5, min: 0, exclusiveMin: true },
      { label: 'Net AC performance factor', unit: '%', value: 80, min: 0, exclusiveMin: true, max: 100 },
    ],
    outputs: [{ label: 'Estimated DC array rating', unit: 'kW', formula: 'DC power rating = daily AC energy / (peak sun hours × performance factor / 100)' }],
    solve: ([daily, sun, performance]) => [daily / (sun * (performance / 100))], example: [4],
    assumptions: 'Use peak sun hours for the relevant period and panel plane, and a net derate for site and conversion losses. This energy-balance estimate does not size wiring, strings, inverters or protection; use a qualified designer for installation decisions.',
    reference: { title: 'Sandia PV Performance Modeling Collaborative — Performance Ratio', url: 'https://pvpmc.sandia.gov/modeling-guide/5-ac-system-output/pv-performance-metrics/performance-ratio/' },
    keywords: ['solar kW estimate', 'photovoltaic nameplate'],
  },
  {
    slug: 'solar-battery-sizing', title: 'Solar Battery Energy Sizing Calculator', category: 'energy',
    description: 'Estimate nominal battery storage energy for an energy demand over a period without solar generation.',
    fields: [
      { label: 'Daily energy needed at the load', unit: 'kWh/day', value: 3.6, min: 0 },
      { label: 'Days without generation', unit: 'days', value: 2, min: 0 },
      { label: 'Allowed depth of discharge', unit: '%', value: 80, min: 0, exclusiveMin: true, max: 100 },
      { label: 'Battery-to-load delivery efficiency', unit: '%', value: 90, min: 0, exclusiveMin: true, max: 100 },
    ],
    outputs: [{ label: 'Estimated nominal storage energy', unit: 'kWh', formula: 'Storage energy = daily load energy × days / ((depth of discharge / 100) × (delivery efficiency / 100))' }],
    solve: ([daily, days, depth, efficiency]) => [daily * days / ((depth / 100) * (efficiency / 100))], example: [10],
    assumptions: 'Energy-only planning estimate. Starts from full charge and assumes no generation over the chosen interval. Use the manufacturer-supported discharge limit and one-way efficiency to the load, not round-trip efficiency. Does not assess surge power, recharge time, aging, equipment selection, wiring or installation.',
    reference: { title: 'Rydh — Energy Analysis of Batteries in Photovoltaic Systems (Sandia conference proceedings)', url: 'https://www.sandia.gov/files/ess/EESAT/2003_papers/Rydh.pdf' },
    keywords: ['storage kWh', 'days of autonomy', 'depth of discharge'],
  },
  {
    slug: 'inverter-efficiency', title: 'Inverter Efficiency Calculator', category: 'energy',
    description: 'Calculate DC-to-AC conversion efficiency and power loss from measured input and output power.',
    fields: [
      { label: 'DC input power', unit: 'W', value: 500, min: 0, exclusiveMin: true },
      { label: 'Real AC output power', unit: 'W', value: 450, min: 0 },
    ],
    outputs: [
      { label: 'Conversion efficiency', unit: '%', formula: 'Efficiency = 100 × real AC output power / DC input power' },
      { label: 'Conversion loss', unit: 'W', formula: 'Power loss = DC input power − real AC output power' },
    ],
    solve: ([input, output]) => output > input
      ? 'Real AC output power cannot exceed DC input power for this steady-state model.'
      : [(output / input) * 100, input - output],
    example: [90, 50],
    assumptions: 'Compare simultaneous steady-state measurements with no other input or stored energy contributing. Use real AC watts, not apparent power in VA. Efficiency varies with operating point.',
    reference: { title: 'Sandia PV Performance Modeling Collaborative — CEC Inverter Test Protocol', url: 'https://pvpmc.sandia.gov/modeling-guide/dc-to-ac-conversion/cec-inverter-test-protocol/' },
    keywords: ['DC to AC efficiency', 'power loss'],
  },
  {
    slug: 'ups-runtime', title: 'UPS Runtime Calculator', category: 'energy',
    description: 'Estimate loaded backup time from usable battery energy and UPS efficiency at the specified load.',
    fields: [
      { label: 'Usable battery-side energy at this load', unit: 'Wh', value: 100, min: 0 },
      { label: 'Real AC load', unit: 'W', value: 250, min: 0, exclusiveMin: true },
      { label: 'Net UPS efficiency on battery', unit: '%', value: 85, min: 0, exclusiveMin: true, max: 100 },
    ],
    outputs: [{ label: 'Estimated UPS runtime', unit: 'min', formula: 'Runtime = 60 × usable DC energy × efficiency / 100 / real AC load' }],
    solve: ([energyWh, watts, efficiency]) => [energyWh * (efficiency / 100) / watts * 60], example: [20.4],
    assumptions: 'Use battery energy available at this discharge rate through the UPS cutoff, not nominal nameplate energy. Use on-battery efficiency including UPS overhead at the specified real load. Verify actual runtime with the manufacturer’s load curves or a controlled test; do not use this estimate for critical backup.',
    reference: { title: 'Vertiv Liebert GXE User Guide — Battery Run Times by load', url: 'https://www.vertiv.com/4a2d0a/globalassets/shared/liebert-gxe-ups-1-3kva-user-guide-sl-71224---en.pdf#page=51' },
    keywords: ['uninterruptible power supply', 'backup minutes'],
  },
  {
    slug: 'ev-charging-time', title: 'EV Charging Time Calculator', category: 'energy',
    description: 'Estimate how long an EV charging session takes between two states of charge.',
    fields: [
      { label: 'Usable EV battery capacity', unit: 'kWh', value: 72, min: 0, exclusiveMin: true },
      { label: 'Starting state of charge', unit: '%', value: 20, min: 0, max: 100 },
      { label: 'Target state of charge', unit: '%', value: 80, min: 0, max: 100 },
      { label: 'Average power entering vehicle', unit: 'kW', value: 8, min: 0, exclusiveMin: true },
      { label: 'Vehicle inlet-to-battery efficiency', unit: '%', value: 90, min: 0, exclusiveMin: true, max: 100 },
    ],
    outputs: [
      { label: 'Estimated charging time', unit: 'h', formula: 'Time = energy added / (average inlet power × efficiency / 100)' },
      { label: 'Energy added to battery', unit: 'kWh', formula: 'Energy added = usable capacity × (target % − starting %) / 100' },
    ],
    solve: ([capacity, start, target, averagePower, efficiency]) => {
      if (target < start) return 'Target state of charge cannot be below the starting state of charge.';
      const added = capacity * ((target - start) / 100);
      return [added / (averagePower * (efficiency / 100)), added];
    },
    example: [6, 43.2],
    assumptions: 'Use average power at the vehicle inlet over the requested interval, not peak station rating. Vehicle and equipment limits, temperature, taper and auxiliary consumption affect the average power and charging efficiency. Does not size charging equipment or electrical circuits.',
    reference: { title: 'U.S. DOE Alternative Fuels Data Center — EV charging equipment and charging time', url: 'https://afdc.energy.gov/fuels/electricity-stations' },
    keywords: ['electric vehicle', 'EV battery', 'charging duration'],
  },
  {
    slug: 'energy-cost-savings', title: 'Energy Cost Savings Calculator', category: 'energy',
    description: 'Compare annual electricity use and cost before and after a change in equipment or operating power.',
    fields: [
      { label: 'Baseline average power while running', unit: 'W', value: 100, min: 0 },
      { label: 'Replacement average power while running', unit: 'W', value: 25, min: 0 },
      { label: 'Usage per operating day', unit: 'h/day', value: 8, min: 0, max: 24 },
      { label: 'Operating days per year', unit: 'days/year', value: 250, min: 0, max: 366 },
      { label: 'Marginal electricity rate', unit: 'USD/kWh', value: 0.2, min: 0 },
    ],
    outputs: [
      { label: 'Annual energy savings', unit: 'kWh/year', formula: 'Energy savings = (baseline watts − replacement watts) × daily hours × annual operating days / 1000' },
      { label: 'Annual electricity cost savings', unit: 'USD/year', formula: 'Cost savings = annual energy savings × marginal electricity rate' },
    ],
    solve: ([baseline, replacement, hours, days, rate]) => {
      const saved = (baseline - replacement) / 1000 * hours * days;
      return [saved, saved * rate];
    },
    example: [150, 30],
    assumptions: 'Both cases use the same schedule and a constant marginal energy rate. Excludes fixed charges, demand charges, changing rates, and any standby differences outside the specified hours. A negative result means an increase.',
    reference: { title: 'The NEED Project — Electricity: Measuring Electricity (U.S. DOE education archive)', url: 'https://www1.eere.energy.gov/education/pdfs/basics_intermediateenergyinfobook.pdf#page=42' },
    keywords: ['electricity savings', 'power consumption cost'],
  },
  {
    slug: 'solar-payback-period', title: 'Solar Simple Payback Period Calculator', category: 'energy',
    description: 'Estimate how many years it takes for constant net annual savings to recover an upfront solar cost.',
    fields: [
      { label: 'Net upfront cost', unit: 'USD', value: 12000, min: 0 },
      { label: 'Gross annual bill savings and export value', unit: 'USD/year', value: 1400, min: 0 },
      { label: 'Additional annual operating costs', unit: 'USD/year', value: 200, min: 0 },
    ],
    outputs: [
      { label: 'Simple payback period', unit: 'years', formula: 'Payback = net upfront cost / net annual savings' },
      { label: 'Net annual savings', unit: 'USD/year', formula: 'Net annual savings = gross annual savings and export value − additional annual operating costs' },
    ],
    solve: ([cost, gross, expenses]) => {
      const net = gross - expenses;
      return net > 0 ? [cost / net, net] : 'Simple payback requires positive net annual savings.';
    },
    example: [10, 1200],
    assumptions: 'Use your own verified cash cost, incentives, tariff and export compensation. Assumes level annual net savings. Excludes discounting, financing, tariff changes, degradation and future replacements; it does not establish lifetime value or investment suitability.',
    reference: { title: 'U.S. DOE — Simple Photovoltaic Economic Calculations', url: 'https://www1.eere.energy.gov/solar/pdfs/simple_pv_economic_calculations_mi.pdf' },
    keywords: ['solar break-even', 'simple payback'],
  },
  {
    slug: 'battery-c-rate', title: 'Battery C-Rate Calculator', category: 'energy',
    description: 'Convert a battery’s rated capacity and load current into a C-rate, ideal run time at that rate, and the 1C current.',
    fields: [
      { label: 'Rated capacity', unit: 'Ah', value: 5, min: 0, exclusiveMin: true, units: [{ symbol: 'Ah', factor: 1 }, { symbol: 'mAh', factor: 0.001 }] },
      { label: 'Load current', unit: 'A', value: 1, min: 0, exclusiveMin: true, units: [{ symbol: 'A', factor: 1 }, { symbol: 'mA', factor: 0.001 }] },
    ],
    outputs: [
      { label: 'C-rate', unit: '1/h', formula: 'C-rate = I / C' },
      { label: 'Ideal run time at this rate', unit: 'h', formula: 't = C / I' },
      { label: '1C current', unit: 'A', formula: 'I₁C = C × 1 h⁻¹' },
    ],
    solve: ([capacity, current]) => [current / capacity, capacity / current, capacity],
    example: [0.2, 5, 5],
    assumptions: 'Assumes the full rated capacity is usable at a constant current and that capacity is independent of discharge rate. Real cells deliver less at high C-rates and are limited by their maximum charge and discharge ratings, which this tool does not specify.',
    reference: { title: 'Battery University — BU-402: What Is C-rate?', url: 'https://batteryuniversity.com/article/bu-402-what-is-c-rate' },
    keywords: ['C-rate', 'charge rate', 'discharge rate', '1C current', 'battery runtime'],
  },
];
