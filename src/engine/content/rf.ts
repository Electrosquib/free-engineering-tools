import type { ToolContent } from './types';

export const rfContent: Record<string, ToolContent> = {
  'free-space-path-loss': {
    how: 'Computes the spreading loss of an ideal, unobstructed line-of-sight radio link: 20 log10(4πdf/c), with distance in metres and frequency in Hz. It includes no antenna gain and no atmospheric or ground effects.',
    vars: [
      { sym: 'f', text: 'Carrier frequency, in MHz (converted to Hz).' },
      { sym: 'd', text: 'Distance between antennas, in km (converted to m).' },
      { sym: 'c', text: 'Speed of light, 299,792,458 m/s.' },
      { sym: 'FSPL', text: 'Free-space path loss, in decibels.' },
    ],
    origin: 'Harald Friis of Bell Labs published the free-space transmission formula in 1946, and engineers still call it the Friis equation. It shows the loss growing with both distance and frequency.',
  },
  'rf-link-budget': {
    how: 'Walks a signal from transmitter to receiver in decibels: transmit power plus transmit gain gives EIRP; subtract path loss and feed losses, add receive gain to get received power; compare with sensitivity to get the margin.',
    vars: [
      { sym: 'PTX', text: 'Transmitted power, in dBm.' },
      { sym: 'GTX, GRX', text: 'Antenna gains, in dBi.' },
      { sym: 'LTX, LRX', text: 'Feed-line losses, in dB.' },
      { sym: 'Lpath', text: 'Path loss between antennas, in dB.' },
      { sym: 'M', text: 'Link margin above receiver sensitivity, in dB.' },
    ],
    origin: 'Link budgets came out of Bell Labs’ microwave relay and radar work in the 1940s and 1950s, once the decibel (named in 1928) let every gain and loss be added and subtracted as plain numbers.',
  },
  'dbm-to-watts': {
    how: 'dBm is power compared with 1 milliwatt on a logarithmic scale. The calculator converts it to watts with P = 10^((dBm − 30)/10).',
    vars: [
      { sym: 'dBm', text: 'Power level relative to 1 mW.' },
      { sym: 'P', text: 'Power, in watts.' },
    ],
    origin: 'Bell Telephone Laboratories invented the decibel in 1924, as the “transmission unit” for measuring telephone line loss, and attached Alexander Graham Bell’s name in 1928. Referencing it to 1 mW gave dBm.',
  },
  'watts-to-dbm': {
    how: 'Converts power in watts to a logarithmic level referenced to 1 milliwatt: dBm = 10 log10(P / 1 W) + 30.',
    vars: [
      { sym: 'P', text: 'Power, in watts.' },
      { sym: 'dBm', text: 'Power level relative to 1 mW.' },
    ],
    origin: 'The decibel’s shift from a line-loss measure to a general power ratio was complete by the 1930s, when broadcast and microwave engineers standardised on 1 mW (dBm) and 1 W (dBW) references.',
  },
  'dbw-conversion': {
    how: 'dBW compares a power with 1 watt instead of 1 milliwatt, so 0 dBW equals 30 dBm. The calculator converts a dBW level into watts and dBm.',
    vars: [
      { sym: 'dBW', text: 'Power level relative to 1 W.' },
      { sym: 'P', text: 'Power, in watts.' },
      { sym: 'dBm', text: 'Equivalent level relative to 1 mW.' },
    ],
    origin: 'Moving the reference from 1 mW to 1 W shifts the scale by exactly 30 dB, a convenience that lets transmitters with hundreds of watts be quoted as tidy numbers like 20 dBW.',
  },
  wavelength: {
    how: 'Divides a wave’s phase velocity in its medium by its frequency to give the length of one cycle, in the same units as the velocity.',
    vars: [
      { sym: 'vphase', text: 'Phase velocity in the medium, in m/s (about 0.66–0.85 c in cable).' },
      { sym: 'f', text: 'Frequency, in hertz.' },
      { sym: 'λ', text: 'Wavelength, in metres.' },
    ],
    origin: 'Thomas Young’s double-slit experiment of 1801 and Fresnel’s wave optics tied wavelength to interference, and Heinrich Hertz measured radio wavelength directly in 1887–88, proving Maxwell’s waves were real.',
  },
  'frequency-to-wavelength': {
    how: 'Divides the exact speed of light in vacuum, 299,792,458 m/s, by the frequency to give the free-space wavelength.',
    vars: [
      { sym: 'f', text: 'Frequency, in hertz.' },
      { sym: 'λ0', text: 'Free-space wavelength, in metres.' },
    ],
    origin: 'The speed of light was fixed at exactly 299,792,458 m/s in 1983, when the metre was redefined in terms of it. Every radio wavelength since is just that constant divided by frequency.',
  },
  'antenna-dipole-length': {
    how: 'A half-wave dipole is half a wavelength long, shortened by a factor K (about 0.95) because real wire has thickness and end effects. The calculator gives the total length and the length of each arm.',
    vars: [
      { sym: 'f', text: 'Operating frequency, in hertz.' },
      { sym: 'K', text: 'Length shortening factor, typically 0.90–0.98.' },
      { sym: 'L', text: 'Total dipole length, in metres.' },
      { sym: 'Larm', text: 'Length of each half, in metres.' },
    ],
    origin: 'Heinrich Hertz built the first half-wave dipole in 1887 to prove Maxwell’s waves existed. Shortening factors arrived later, when radio amateurs found real wire resonates slightly below the textbook half wavelength.',
  },
  'quarter-wave-antenna-length': {
    how: 'A quarter-wave vertical is a quarter wavelength long, shortened a little by the end-effect factor K. It needs a ground plane or radials to work as intended.',
    vars: [
      { sym: 'f', text: 'Operating frequency, in hertz.' },
      { sym: 'K', text: 'Length shortening factor, typically about 0.95.' },
      { sym: 'L', text: 'Element length, in metres.' },
    ],
    origin: 'Guglielmo Marconi’s 1890s spark transmitters used grounded verticals near a quarter wavelength tall, and his 1901 transatlantic signal relied on the same principle. Engineers only later explained why it needed a ground plane underneath.',
  },
  vswr: {
    how: 'VSWR measures mismatch between a load and its transmission line, computed from the reflection coefficient Γ as (1 + |Γ|)/(1 − |Γ|). A ratio of 1:1 is a perfect match.',
    vars: [
      { sym: '|Γ|', text: 'Voltage reflection magnitude at the load (0 to 1).' },
      { sym: 'VSWR', text: 'Voltage standing-wave ratio, 1 or greater.' },
    ],
    origin: 'Standing-wave ratio became a practical line measurement in the 1930s and 1940s with coaxial cable and UHF radar. The Bird Model 43 wattmeter, introduced in 1952, let technicians read forward and reflected power directly.',
  },
  'return-loss': {
    how: 'Return loss says how many decibels of the incident signal are reflected back: −20 log10(|Γ|). Larger numbers mean a better match to the line.',
    vars: [
      { sym: '|Γ|', text: 'Voltage reflection magnitude at the load.' },
      { sym: 'RL', text: 'Return loss, in decibels.' },
    ],
    origin: '“Return loss” began as an echo measure on telephone hybrid coils in the 1920s, and radio engineers borrowed the name for the power reflected from an impedance mismatch.',
  },
  'reflection-coefficient': {
    how: 'Compares load resistance with line impedance: Γ = (RL − Z0)/(RL + Z0). The calculator also gives its magnitude and the percentage of incident power reflected.',
    vars: [
      { sym: 'RL', text: 'Load resistance, in ohms.' },
      { sym: 'Z0', text: 'Line characteristic impedance, in ohms.' },
      { sym: 'Γ', text: 'Signed voltage reflection coefficient.' },
      { sym: '|Γ|² × 100', text: 'Percentage of incident power reflected.' },
    ],
    origin: 'The reflection coefficient comes from Oliver Heaviside’s transmission-line theory of the 1880s, built on his telegrapher’s equations and the idea of characteristic impedance Z0.',
  },
  'mismatch-loss': {
    how: 'Mismatch loss is the fraction of power that never reaches the load because it is reflected: −10 log10(1 − |Γ|²).',
    vars: [
      { sym: '|Γ|', text: 'Voltage reflection magnitude at the load.' },
      { sym: 'ML', text: 'Mismatch loss, in decibels.' },
    ],
    origin: 'Mismatch loss entered the engineering vocabulary with the waveguide and radar work of the 1940s, where reflected power meant wasted transmitter effort.',
  },
  'fresnel-zone': {
    how: 'For a path split into distances d1 and d2, the outer radius of the n-th Fresnel zone is √(n λ d1d2/(d1+d2)). For the first zone it gives the clearance a reliable line-of-sight link needs.',
    vars: [
      { sym: 'f', text: 'Carrier frequency, in hertz.' },
      { sym: 'd1, d2', text: 'Distances from transmitter and receiver, in metres.' },
      { sym: 'n', text: 'Zone number (1 for the first Fresnel zone).' },
      { sym: 'rn', text: 'Outer zone radius at that point, in metres.' },
    ],
    origin: 'Augustin-Jean Fresnel showed around 1815 that wavefronts can be divided into zones whose interference explains diffraction. Radio engineers adopted the same zones in the 1940s to choose antenna heights.',
  },
  'thermal-noise': {
    how: 'Thermal noise power available in a bandwidth B is kTB, where k is Boltzmann’s constant and T is in kelvin. The calculator also gives the level in dBm.',
    vars: [
      { sym: 'k', text: 'Boltzmann’s constant, 1.380649 × 10⁻²³ J/K.' },
      { sym: 'T', text: 'Noise temperature, in kelvin.' },
      { sym: 'B', text: 'Equivalent noise bandwidth, in hertz.' },
      { sym: 'N', text: 'Thermal noise power, in watts.' },
    ],
    origin: 'In 1928 Harry Nyquist at Bell Labs explained the agitation of charge carriers in resistors and derived kTB. It set a hard floor under every radio receiver built since.',
  },
  'receiver-sensitivity': {
    how: 'Adds the thermal noise floor at the standard 290 K reference in the channel bandwidth, the receiver noise figure, and the required signal-to-noise ratio to find the weakest signal it can detect.',
    vars: [
      { sym: 'B', text: 'Equivalent noise bandwidth, in hertz.' },
      { sym: 'NF', text: 'Receiver noise figure, in dB.' },
      { sym: 'SNRreq', text: 'Signal-to-noise ratio required by the demodulator, in dB.' },
      { sym: 'Pmin', text: 'Receiver sensitivity, in dBm.' },
    ],
    origin: 'Harald Friis defined the noise figure in 1944 to characterize receivers for radar and radio-relay systems. The 290 K reference temperature was later fixed by IEEE to make noise-figure numbers comparable between labs.',
  },
  'doppler-frequency': {
    how: 'A reflector or transmitter moving toward you at radial speed v raises the received frequency by about fTX × v / c. The calculator returns the signed shift and the new frequency.',
    vars: [
      { sym: 'fTX', text: 'Transmitted carrier frequency, in hertz.' },
      { sym: 'vrad', text: 'Radial closing speed, in m/s.' },
      { sym: 'Δf', text: 'Signed frequency shift, in hertz.' },
      { sym: 'fRX', text: 'Received frequency, in hertz.' },
    ],
    origin: 'Christian Doppler described the frequency shift of moving sources in 1842, first for starlight. Police radar in the 1950s made the effect a household traffic fact, and modern FMCW radar still measures speed from the same shift.',
  },
};
