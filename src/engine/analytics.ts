/** Cloudflare Web Analytics beacon token (public, 32 hex chars), read from build env. */
export function cfAnalyticsToken(): string | undefined {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const token = env?.PUBLIC_CF_ANALYTICS_TOKEN?.trim();
  return token && /^[a-f0-9]{32}$/.test(token) ? token : undefined;
}
