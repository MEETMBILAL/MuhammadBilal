/** Structured JSON logger: one line per event so Vercel Runtime Logs can filter by level, scope and digest. */
type Level = "info" | "warn" | "error";
export function log(level: Level, scope: string, message: string, meta: Record<string, unknown> = {}) {
  const line = JSON.stringify({ level, scope, message, ts: new Date().toISOString(), ...meta });
  if (level === "error") console.error(line); else if (level === "warn") console.warn(line); else console.log(line);
}
export const serializeError = (e: unknown) => e instanceof Error ? { name: e.name, message: e.message, stack: e.stack?.split("\n").slice(0, 6).join("\n"), digest: (e as Error & { digest?: string }).digest } : { message: String(e) };
