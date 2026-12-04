import { NextResponse } from "next/server";
import { contactSchema, MAX_BODY_BYTES, MIN_FILL_MS, MAX_FILL_MS } from "@/lib/contact-schema";
import { clientIp } from "@/lib/security";
import { log, serializeError } from "@/lib/log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const NO_STORE = { "Cache-Control": "no-store" };
const fail = (status: number, error: string, extra: HeadersInit = {}) => NextResponse.json({ ok: false, error }, { status, headers: { ...NO_STORE, ...extra } });
const methodNotAllowed = () => fail(405, "Method not allowed.", { Allow: "POST" });
export { methodNotAllowed as GET, methodNotAllowed as PUT, methodNotAllowed as PATCH, methodNotAllowed as DELETE, methodNotAllowed as OPTIONS };

async function readLimited(req: Request) {
  const reader = req.body?.getReader(); if (!reader) return null;
  const chunks: Uint8Array[] = []; let size = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; size += value.byteLength; if (size > MAX_BODY_BYTES) { await reader.cancel(); return "too-large" as const; } chunks.push(value); }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY; if (!secret) return true; // hook only active when configured
  if (!token) return false;
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret, response: token, remoteip: ip }), signal: AbortSignal.timeout(5000) });
    return ((await r.json()) as { success?: boolean }).success === true;
  } catch { return false; }
}

export async function POST(req: Request) {
  try {
    if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) return fail(415, "Unsupported content type.");
    const text = await readLimited(req);
    if (text === "too-large") return fail(413, "Request is too large.");
    if (!text) return fail(400, "Invalid request.");
    let json: unknown; try { json = JSON.parse(text); } catch { return fail(400, "Invalid request."); }
    const parsed = contactSchema.safeParse(json);
    if (!parsed.success) return fail(400, parsed.error.issues[0]?.message ?? "Invalid request.");
    const d = parsed.data; const ip = clientIp(req.headers);

    const elapsed = Date.now() - d.startedAt;
    if (d.website || elapsed < MIN_FILL_MS || elapsed > MAX_FILL_MS) { log("warn", "contact", "Spam heuristic tripped", { honeypot: !!d.website, elapsed }); return NextResponse.json({ ok: true }, { headers: NO_STORE }); } // bots get a silent success
    if (!(await verifyTurnstile(d.turnstileToken, ip))) return fail(400, "Verification failed. Please try again.");

    const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
    if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) { log("error", "contact", "Mail provider is not configured"); return fail(503, "The contact form is temporarily unavailable. Please email me directly."); }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ from: CONTACT_FROM_EMAIL, to: [CONTACT_TO_EMAIL], reply_to: d.email, subject: `Portfolio enquiry from ${d.name}`, text: `Name: ${d.name}\nEmail: ${d.email}\n\n${d.message}` }),
    });
    if (!res.ok) { log("error", "contact", "Mail provider rejected the request", { status: res.status }); return fail(502, "Your message could not be sent. Please try again later or email me directly."); }
    log("info", "contact", "Contact message delivered", { length: d.message.length });
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  } catch (e) {
    log("error", "contact", "Unhandled error", { error: serializeError(e) });
    return fail(500, "Something went wrong. Please try again later.");
  }
}
