export function formatNumber(n: number): string {
  if (n === 0) return '0';
  return Math.abs(n) < 1e-6 || Math.abs(n) >= 1e9
    ? n.toExponential(5)
    : n.toLocaleString('en-US', { maximumSignificantDigits: 9 });
}
