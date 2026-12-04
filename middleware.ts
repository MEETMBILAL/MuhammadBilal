import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/security";

// Skips static assets only. Public pages still get CSP + path checks; Googlebot/AI crawlers are never rate limited or blocked here.
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico|pdf|txt|xml|html)$).*)"] };

const API_MAX_BYTES = 10 * 1024;
const text = (body: string, status: number, h: HeadersInit = {}) => new NextResponse(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...h } });
const json = (error: string, status: number, h: HeadersInit = {}) => NextResponse.json({ ok: false, error }, { status, headers: { "Cache-Control": "no-store", ...h } });

function buildCsp(nonce: string) {
  const dev = process.env.NODE_ENV !== "production";
  const preview = process.env.VERCEL_ENV === "preview";
  const turnstile = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? " https://challenges.cloudflare.com" : "";
  const live = preview ? " https://vercel.live" : "";
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://va.vercel-scripts.com${turnstile}${live}${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'", // React inline style attributes require this; scripts stay strict
    `img-src 'self' data: blob:${live}`,
    "font-src 'self' data:",
    `connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com${turnstile}${live}${dev ? " ws: wss:" : ""}`,
    `frame-src ${turnstile || live ? `${turnstile}${live}`.trim() : "'none'"}`,
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "manifest-src 'self'",
    "worker-src 'self' blob:",
    ...(dev ? [] : ["upgrade-insecure-requests"]),
  ].join("; ");
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  // Reject traversal, encoded traversal, null bytes, backslashes and absurd paths early.
  if (pathname.length > 300 || /(\.\.|%2e%2e|%00|%5c|\\)/i.test(pathname) || /(\.\.|%2e%2e|%00|%5c)/i.test(req.url.split("?")[0].slice(8))) return text("Bad request", 400);

  if (pathname.startsWith("/api/")) {
    if (req.method !== "POST") return json("Method not allowed.", 405, { Allow: "POST" });
    const origin = req.headers.get("origin"); if (origin && new URL(origin).host !== req.headers.get("host")) return json("Forbidden.", 403);
    const len = Number(req.headers.get("content-length") ?? "0"); if (len > API_MAX_BYTES) return json("Request is too large.", 413);
    const rl = await rateLimit(`${pathname}:${clientIp(req.headers)}`);
    if (!rl.ok) return json("Too many requests. Please try again later.", 429, { "Retry-After": String(rl.retryAfter) });
    return NextResponse.next();
  }

  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce);
  const headers = new Headers(req.headers);
  headers.set("x-nonce", nonce);
  headers.set("content-security-policy", csp);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set("Content-Security-Policy", csp);
  return res;
}
