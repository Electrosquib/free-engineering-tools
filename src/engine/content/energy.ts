import type { ToolContent } from './types';

export const energyContent: Record<string, ToolContent> = {
  'battery-runtime': {
    how: 'Divides usable battery capacity in mAh by the average current draw in mA to give hours of runtime. Enter the capacity above your cutoff voltage and the current measured at the battery, including converter losses.',
    vars: [
      { sym: 'C', text: 'Usable capacity above the cutoff, in mAh.' },
      { sym: 'I', text: 'Average current drawn from the battery, in mA.' },
      { sym: 't', text: 'Estimated runtime, in hours.' },
    ],
    origin: 'Alessandro Volta built the first battery, the voltaic pile, in 1800 after Luigi Galvani’s frog-leg experiments. The ampere-hour became a formal capacity unit with the practical electrical units of the 1880s and 1890s.',
  },
  'battery-capacity': {
    how: 'Multiplies the average current a device draws by the runtime you need, giving the usable capacity to specify before adding margin for temperature, aging, and cutoff voltage.',
    vars: [
      { sym: 'I', text: 'Average battery current, in amperes.' },
      { sym: 't', text: 'Target runtime, in hours.' },
      { sym: 'C', text: 'Required usable capacity, in amp-hours.' },
    ],
    origin: 'The 1891 Electrical Congress in Frankfurt defined the ampere-hour as a practical unit of charge. Battery datasheets have quoted capacity that way, at a stated discharge rate, ever since.',
  },
  'battery-pack-configuration': {
    how: 'Series cells add voltage and parallel strings add capacity. Enter the cell ratings and the pack layout to get pack voltage, pack capacity, total energy, and the cell count.',
    vars: [
      { sym: 'Vcell', text: 'Nominal voltage of one cell, in volts.' },
      { sym: 'Ccell', text: 'Rated capacity of one cell, in amp-hours.' },
      { sym: 'Nseries', text: 'Cells connected in series per string.' },
      { sym: 'Nparallel', text: 'Parallel strings in the pack.' },
      { sym: 'Epack', text: 'Nominal pack energy, in watt-hours.' },
    ],
    origin: 'Gaston Planté’s lead-acid cell of 1859 could be stacked into any voltage, which made series strings the standard way to build a battery bank. Parallel strings for extra capacity followed in telegraph and telephone stations.',
  },
  'battery-charging-time': {
    how: 'Estimates how long a battery takes to charge from its starting charge to your target: usable capacity times the percentage points to add, divided by the average net charge rate.',
    vars: [
      { sym: 'C', text: 'Usable battery capacity, in amp-hours.' },
      { sym: 'start, target', text: 'Starting and target state of charge, in percent.' },
      { sym: 'I', text: 'Average net charge rate stored, in amperes.' },
      { sym: 't', text: 'Estimated charging time, in hours.' },
    ],
    origin: 'Lithium-ion cells are charged in two phases — constant current, then constant voltage as the cell fills — a protocol that took shape in the 1970s and 1980s. Because the current tapers, charge time is estimated from an average rate.',
  },
  'battery-energy': {
    how: 'Multiplies nominal battery voltage by rated capacity to give nominal energy in watt-hours, and divides by 1000 for kilowatt-hours.',
    vars: [
      { sym: 'Vnom', text: 'Nominal battery voltage, in volts.' },
      { sym: 'Crated', text: 'Rated capacity, in amp-hours.' },
      { sym: 'E', text: 'Nominal energy, in Wh and kWh.' },
    ],
    origin: 'The watt-hour dates to the same 1880s committees that defined the volt, ampere, and ohm. Lithium-ion cells, first sold in a Sony camcorder in 1991, are still rated in exactly this way.',
  },
  'watt-hours-to-amp-hours': {
    how: 'Divides stored energy in watt-hours by the system voltage to find the charge capacity in amp-hours a battery must deliver.',
    vars: [
      { sym: 'E', text: 'Energy, in watt-hours.' },
      { sym: 'V', text: 'System voltage, in volts.' },
      { sym: 'C', text: 'Charge capacity, in amp-hours.' },
    ],
    origin: 'Watt-hours measure energy and amp-hours measure charge; voltage is the bridge between them, fixed when the practical units were defined in the 1880s. Airline rules that cap spare lithium batteries at 100 Wh are why the conversion matters to travellers.',
  },
  'amp-hours-to-watt-hours': {
    how: 'Multiplies charge capacity in amp-hours by the battery voltage to get stored energy in watt-hours — the number that lets you compare packs of different voltages.',
    vars: [
      { sym: 'C', text: 'Charge capacity, in amp-hours.' },
      { sym: 'V', text: 'Battery voltage, in volts.' },
      { sym: 'E', text: 'Energy, in watt-hours.' },
    ],
    origin: 'Aviation regulators limit spare lithium batteries by watt-hours rather than amp-hours, because 100 Wh means the same energy at any voltage. That single rule made the Ah × V conversion familiar well beyond engineering.',
  },
  'solar-panel-energy-production': {
    how: 'Estimates daily AC energy by multiplying the DC array rating by peak sun hours at your location and a performance factor that accounts for heat, wiring, inverter, and soiling losses.',
    vars: [
      { sym: 'PDC', text: 'Rated DC solar array power, in kW.' },
      { sym: 'H', text: 'Peak sun hours in the panel plane, in hours per day.' },
      { sym: 'fperf', text: 'Net AC performance factor, in percent.' },
      { sym: 'Eday', text: 'Estimated daily AC energy, in kWh.' },
    ],
    origin: 'Bell Labs demonstrated the first practical silicon solar cell in 1954. “Peak sun hours” — hours at the standard 1 kW/m² irradiance — became the solar industry’s shorthand for turning local sunshine into predicted energy.',
  },
  'solar-array-sizing': {
    how: 'Inverts the energy estimate: divides the daily AC energy you need by the peak sun hours and the performance factor to size the DC array that can deliver it.',
    vars: [
      { sym: 'Eday', text: 'Daily AC energy target, in kWh per day.' },
      { sym: 'H', text: 'Peak sun hours in the panel plane, in hours per day.' },
      { sym: 'fperf', text: 'Net AC performance factor, in percent.' },
      { sym: 'PDC', text: 'Estimated DC array rating needed, in kW.' },
    ],
    origin: 'The Vanguard 1 satellite of 1958 carried the first solar arrays, forcing its designers to size panels from a mission energy budget. The same running division is still standard practice for off-grid systems.',
  },
  'solar-battery-sizing': {
    how: 'Sizes storage from the daily load energy, the number of days without sun, the usable depth of discharge, and the battery-to-load delivery efficiency.',
    vars: [
      { sym: 'Eday', text: 'Daily energy needed at the load, in kWh per day.' },
      { sym: 'd', text: 'Days without generation to ride through.' },
      { sym: 'DOD', text: 'Allowed depth of discharge, in percent.' },
      { sym: 'η', text: 'Battery-to-load delivery efficiency, in percent.' },
      { sym: 'Estore', text: 'Estimated nominal storage energy, in kWh.' },
    ],
    origin: 'Planté’s lead-acid cell of 1859 already had a depth-of-discharge limit that shortened its life. The off-grid solar boom of the 1970s and 1980s turned those limits and efficiency losses into this standard sizing rule.',
  },
  'inverter-efficiency': {
    how: 'Divides real AC output power by DC input power to get conversion efficiency, or subtracts the two to see the watts lost as heat.',
    vars: [
      { sym: 'PDC', text: 'DC input power, in watts.' },
      { sym: 'PAC', text: 'Real AC output power, in watts.' },
      { sym: 'η', text: 'Conversion efficiency, in percent.' },
      { sym: 'Ploss', text: 'Power lost as heat, in watts.' },
    ],
    origin: 'Inverters take their name from inverting DC into AC. Power MOSFETs in the 1970s and IGBTs from 1980 pushed practical conversion efficiency above 90%, which is what made battery-powered AC practical.',
  },
  'ups-runtime': {
    how: 'Estimates runtime on battery by multiplying the usable DC energy by the UPS efficiency, then dividing by the real AC load in watts and converting to minutes.',
    vars: [
      { sym: 'EDC', text: 'Usable battery-side energy at this load, in Wh.' },
      { sym: 'PAC', text: 'Real AC load, in watts.' },
      { sym: 'η', text: 'Net UPS efficiency on battery, in percent.' },
      { sym: 'tmin', text: 'Estimated runtime, in minutes.' },
    ],
    origin: 'The modern uninterruptible power supply grew out of IBM mainframe power protection in the 1960s. Its runtime calculation has barely changed since: stored DC energy, adjusted for conversion losses, divided by the load.',
  },
  'ev-charging-time': {
    how: 'Multiplies usable battery capacity by the percentage points of charge needed to get energy added, then divides by the average inlet power after charging efficiency losses.',
    vars: [
      { sym: 'C', text: 'Usable EV battery capacity, in kWh.' },
      { sym: 'start, target', text: 'Starting and target state of charge, in percent.' },
      { sym: 'Eadded', text: 'Energy added to the battery, in kWh.' },
      { sym: 'Pin', text: 'Average power entering the vehicle, in kW.' },
      { sym: 'η', text: 'Inlet-to-battery efficiency, in percent.' },
      { sym: 't', text: 'Estimated charging time, in hours.' },
    ],
    origin: 'Electric cars around 1900 outnumbered gasoline ones in some cities, but slow charging and short range killed them. The lithium-ion pack revived the idea after 2008, and charge-time maths became a car-shopping spec.',
  },
  'energy-cost-savings': {
    how: 'Annualizes the difference between a baseline and a replacement appliance: watt savings times daily hours times operating days gives kWh saved per year, which is multiplied by your marginal electricity rate.',
    vars: [
      { sym: 'Pbase', text: 'Baseline average power while running, in watts.' },
      { sym: 'Prep', text: 'Replacement average power while running, in watts.' },
      { sym: 'h, d', text: 'Hours per day and operating days per year.' },
      { sym: 'r', text: 'Marginal electricity rate, per kWh.' },
      { sym: 'Esaved', text: 'Annual energy savings, in kWh.' },
    ],
    origin: 'The idea that a saved watt-hour is the cheapest watt-hour gained took hold during the energy crises of the 1970s. Efficiency payback studies and appliance energy labels grew out of that period.',
  },
  'solar-payback-period': {
    how: 'Divides net upfront cost by net annual savings — bill savings plus export value, minus added operating costs — to estimate how many years until a solar investment breaks even.',
    vars: [
      { sym: 'Costnet', text: 'Net upfront cost after incentives, in currency.' },
      { sym: 'Sgross', text: 'Gross annual bill savings and export value.' },
      { sym: 'Cop', text: 'Additional annual operating costs.' },
      { sym: 'Snet', text: 'Net annual savings.' },
      { sym: 'tpayback', text: 'Simple payback period, in years.' },
    ],
    origin: 'Payback as an investment test dates to early 20th-century project appraisal. Rooftop PV made it household arithmetic in the 2010s, when module prices fell roughly 90% in a decade.',
  },
  'battery-c-rate': {
    how: 'Divides load current by rated capacity to give the C-rate, the current that would empty the pack in one hour. It also reports ideal run time at that current and the 1C current.',
    vars: [
      { sym: 'C', text: 'Rated battery capacity, in amp-hours (or milliampere-hours).' },
      { sym: 'I', text: 'Constant load current drawn from the battery, in amps.' },
      { sym: 'C-rate', text: 'Discharge rate relative to capacity, in 1/h; 2C empties in half an hour.' },
      { sym: 't', text: 'Ideal run time at that current, in hours.' },
    ],
    origin: 'C-rate label came with rechargeable cells for models and power tools in the 1990s, when packs were sold by how many multiples of capacity they could deliver safely. A 5C pack promised five times its amp-hour rating.',
  },
};
