export type PilotId = 'voltage-divider' | 'rc-low-pass-filter' | 'battery-runtime' | 'free-space-path-loss';
type Result = { values: number[] } | { error: string };

export function calculatePilot(id: PilotId, inputs: number[]): Result {
  const required = id === 'battery-runtime' || id === 'free-space-path-loss' ? 2 : 3;
  if (inputs.length !== required || inputs.some(n => !Number.isFinite(n))) return { error: 'Enter all values as finite numbers.' };
  const [a, b, c] = inputs;
  let values: number[];
  switch (id) {
    case 'voltage-divider': {
      if (b < 0 || c < 0 || (b === 0 && c === 0)) return { error: 'Resistances must be nonnegative and cannot both be zero.' };
      const scale = Math.max(b, c);
      values = [a * ((c / scale) / (b / scale + c / scale))];
      break;
    }
    case 'rc-low-pass-filter': {
      if (a <= 0 || b <= 0 || c < 0) return { error: 'Resistance and capacitance must be positive; frequency cannot be negative.' };
      const cutoff = (1 / (2 * Math.PI)) / (a * b);
      if (!(cutoff > 0 && Number.isFinite(cutoff))) return { error: 'Cutoff frequency is outside the numeric range.' };
      values = [cutoff, rcGainDb(c, cutoff)];
      break;
    }
    case 'battery-runtime':
      if (a < 0 || b <= 0) return { error: 'Capacity cannot be negative, and average current must be positive.' };
      values = [a / b];
      break;
    case 'free-space-path-loss':
      if (a <= 0 || b <= 0) return { error: 'Frequency and distance must be positive.' };
      values = [20 * (Math.log10(4 * Math.PI / 299_792_458) + Math.log10(a) + Math.log10(b))];
  }
  return values.every(Number.isFinite) ? { values } : { error: 'Result is outside the numeric range.' };
}

function rcGainDb(frequency: number, cutoff: number): number {
  if (frequency === 0) return 0;
  const ratio = frequency / cutoff;
  if (!Number.isFinite(ratio)) return -20 * (Math.log10(frequency) - Math.log10(cutoff));
  return ratio <= 1 ? -10 * Math.log1p(ratio * ratio) / Math.LN10 : -20 * Math.log10(Math.hypot(1, ratio));
}
