"use client";

import { useEffect, useId, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { EMAIL } from "@/lib/site";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };
declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: { sitekey: string; callback: (t: string) => void; theme?: string }) => void } } }
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const field = "mt-1.5 w-full rounded-xl border border-white/15 bg-white/[.04] px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:border-indigo-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300/60";

export default function ContactForm() {
  const id = useId();
  const started = useRef(Date.now());
  const tsRef = useRef<HTMLDivElement>(null);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => { started.current = Date.now(); }, []);
  useEffect(() => { // optional Cloudflare Turnstile hook, active only when a site key is configured
    if (!SITE_KEY || !tsRef.current) return;
    const mount = () => window.turnstile?.render(tsRef.current as HTMLElement, { sitekey: SITE_KEY, callback: setToken, theme: "dark" });
    if (window.turnstile) { mount(); return; }
    const s = document.createElement("script"); s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.async = true; s.onload = mount; document.head.appendChild(s);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (status.kind === "sending") return;
    const f = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(12000),
        body: JSON.stringify({ name: f.get("name"), email: f.get("email"), message: f.get("message"), website: f.get("website") ?? "", startedAt: started.current, turnstileToken: token || undefined }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) { setStatus({ kind: "ok", msg: "Thanks! Your message was sent. I will reply within 24 hours." }); track("contact_form_submit"); (e.target as HTMLFormElement).reset(); started.current = Date.now(); }
      else setStatus({ kind: "error", msg: res.status === 429 ? "Too many messages. Please wait a few minutes and try again." : data.error ?? "Something went wrong. Please try again." });
    } catch { setStatus({ kind: "error", msg: "The request timed out. Please try again or email me directly." }); }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="mt-8 rounded-2xl border border-white/10 bg-white/[.03] p-5 text-left sm:p-7" aria-labelledby={`${id}-t`}>
      <h3 id={`${id}-t`} className="text-lg font-semibold text-white">Send a message</h3>
      <p className="mt-1 text-xs text-neutral-400">Prefer email? Write to <a className="text-indigo-300 underline-offset-4 hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div><label htmlFor={`${id}-n`} className="text-xs font-medium text-neutral-300">Name</label><input id={`${id}-n`} name="name" required minLength={2} maxLength={80} autoComplete="name" className={field} placeholder="Your name" /></div>
        <div><label htmlFor={`${id}-e`} className="text-xs font-medium text-neutral-300">Email</label><input id={`${id}-e`} name="email" type="email" required maxLength={120} autoComplete="email" className={field} placeholder="you@company.com" /></div>
      </div>
      <div className="mt-4"><label htmlFor={`${id}-m`} className="text-xs font-medium text-neutral-300">Message</label><textarea id={`${id}-m`} name="message" required minLength={10} maxLength={2000} rows={5} className={`${field} resize-y`} placeholder="Tell me about your project, timeline and goals" /></div>
      {/* Honeypot: invisible to people and assistive tech, irresistible to bots */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {SITE_KEY && <div ref={tsRef} className="mt-4" />}
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status.kind === "sending" || (!!SITE_KEY && !token)} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-indigo-100 disabled:opacity-60">{status.kind === "sending" ? "Sending…" : "Send message"}</button>
        <p role="status" aria-live="polite" className={`text-sm ${status.kind === "error" ? "text-rose-300" : "text-emerald-300"}`}>{status.msg}</p>
      </div>
    </form>
  );
}
