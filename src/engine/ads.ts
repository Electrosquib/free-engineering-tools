/** Build-time ad configuration. Read through a local cast so strict tsc stays clean. */
export function adsenseClient(): string | undefined {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const client = env?.PUBLIC_ADSENSE_CLIENT?.trim();
  return client || undefined;
}
