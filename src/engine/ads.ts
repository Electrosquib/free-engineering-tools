/** Build-time ad configuration. Read through a local cast so strict tsc stays clean. */
function env(): Record<string, string | undefined> | undefined {
  return (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
}

export function adsenseClient(): string | undefined {
  const client = env()?.PUBLIC_ADSENSE_CLIENT?.trim();
  return client || undefined;
}

/** Numeric ad-unit id for a placement: PUBLIC_AD_UNIT_MAP (JSON placement→id) wins, else PUBLIC_AD_UNIT. */
export function adUnit(placement: string): string | undefined {
  const e = env();
  let map: Record<string, string> = {};
  try { map = e?.PUBLIC_AD_UNIT_MAP ? JSON.parse(e.PUBLIC_AD_UNIT_MAP) : {}; } catch { map = {}; }
  const id = (map[placement] ?? e?.PUBLIC_AD_UNIT)?.trim();
  return id && /^\d{6,}$/.test(id) ? id : undefined;
}
