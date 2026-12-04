import { registerOTel } from "@vercel/otel";
import { log, serializeError } from "@/lib/log";

export function register() {
  registerOTel({ serviceName: "muhammad-bilal-portfolio" });
}

// Surfaces SSR, route-handler and server-component errors as structured Runtime Logs.
export async function onRequestError(err: unknown, request: { path: string; method: string }, context: { routerKind: string; routePath: string; routeType: string }) {
  log("error", "server.request", "Unhandled request error", { path: request.path, method: request.method, routerKind: context.routerKind, routePath: context.routePath, routeType: context.routeType, error: serializeError(err) });
}
