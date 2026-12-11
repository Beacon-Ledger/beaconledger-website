/**
 * Server-only settings, read while the function runs.
 *
 * The site is built in GitHub Actions (`vercel pull` + `vercel build`), not by
 * Vercel itself. Settings marked "Sensitive" in Vercel cannot be read back at
 * that point, so anything `import.meta.env` inlined during the build arrived
 * garbled ("Key not found" from Brevo, "Missing list ID"). The running
 * function's process.env does hold the real values, so that is read first;
 * import.meta.env is the fallback for local `astro dev`.
 *
 * Never import this from client-side code.
 */
export function serverEnv(name: string): string | undefined {
  const runtime = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  const value = runtime ?? (import.meta.env as Record<string, string | undefined>)[name];
  const trimmed = typeof value === 'string' ? value.trim() : undefined;
  return trimmed ? trimmed : undefined;
}
