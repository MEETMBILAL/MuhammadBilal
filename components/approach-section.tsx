"use client";

import { useEffect, useRef, useState } from "react";
import { FAQ } from "@/lib/site";
import { WORK_PHILOSOPHY } from "@/lib/data/credentials";
import { LIFECYCLE_STAGES } from "@/lib/data/lifecycle";
import { DELIVERY_CYCLE } from "@/lib/data/extra";

const EXTRA = [
  { l: ["Structured updates: done, in progress, blocked", "Daily end-of-day written logs and staging review links", "Flexible overlap hours for real-time calls"], t: ["Async", "Transparent", "Reliable"] },
  { l: ["Clean monoliths with Next.js and Django", "Normalized relational data models", "No microservices that slow iteration"], t: ["Next.js", "Django", "SQLite"] },
  { l: ["Repos and credentials created in your accounts", "Documentation and pipelines handed over", "Zero vendor lock-in, 30-day post-launch warranty"], t: ["Git", "Docs", "Handover"] },
  { l: ["Cross-browser stability checks", "Mobile responsiveness verified", "Input sanitization before review"], t: ["QA", "Responsive", "Security"] },
];
const steps = WORK_PHILOSOPHY.map((w, i) => ({ n: w.title, d: w.description, ...EXTRA[i] }));
const AMP = [4.6, 3.8, 5.2, 4.2], PER = [3.1, 3.7, 2.8, 4], PH = [0, 2.1, 4.2, 1];

export default function ApproachSection() {
  const rails = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [flipped, setFlipped] = useState<number | null>(null);

  useEffect(() => {
    const el = rails.current; if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canHover = matchMedia("(hover:hover)").matches;
    const hangs = Array.from(el.querySelectorAll<HTMLElement>(".pend-hang"));
    let vis = false, live = false, raf = 0, last = performance.now(), t = 0;
    const k = hangs.map(() => 1), env = hangs.map(() => 2.6);
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !live) { setOn(true); setTimeout(() => (live = true), 700); }
    }, { threshold: 0.15 });
    io.observe(el);
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      if (vis && live && !reduce) hangs.forEach((h, i) => {
        const card = h.querySelector<HTMLElement>(".pend-card");
        const hold = (canHover && h.matches(":hover")) || card?.classList.contains("on") || card?.matches(":focus-visible");
        k[i] += ((hold ? 0 : 1) - k[i]) * (1 - Math.exp(-dt * 5));
        env[i] += (1 - env[i]) * (1 - Math.exp(-dt * 0.7));
        h.style.transform = `rotate(${(AMP[i] * env[i] * k[i] * Math.sin((Math.PI * 2 / PER[i]) * t + PH[i])).toFixed(3)}deg)`;
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <section id="approach" aria-labelledby="approach-title" className="relative w-full scroll-mt-16 overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 eyebrow">Working Philosophy</p>
          <h2 id="approach-title" className="text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-5xl">How I work with clients</h2>
          <p className="mt-4 text-sm text-neutral-500 sm:text-base">When hiring a remote developer, technical skills alone are not enough. Reliable communication, transparent milestones and accountability keep projects free of friction and surprises. Hover a card to hold it still and read more, or tap on touch screens.</p>
        </div>

        <div ref={rails} className={`pend grid grid-cols-2 gap-y-10 min-[900px]:grid-cols-4 ${on ? "pend-on" : ""}`}>
          {steps.map((s, i) => (
            <div key={s.n} className="pend-slot">
              <i className="pend-rail" style={{ transitionDelay: `${i * 60}ms` }} />
              <div className="pend-drop" style={{ transitionDelay: `${300 + i * 120}ms` }}>
                <div className="pend-hang">
                  <i className="pend-str" />
                  <div className={`pend-card ${flipped === i ? "on" : ""}`} tabIndex={0} role="button" aria-label={`${s.n}. ${s.d}`} aria-pressed={flipped === i}
                    onPointerUp={(e) => { if (e.pointerType !== "mouse") setFlipped(flipped === i ? null : i); }}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped(flipped === i ? null : i); } }}>
                    <div className="pend-in">
                      <div className="pend-face pend-front">
                        <span className="absolute left-[7cqw] top-[7cqw] text-[calc(var(--k)*4.6cqw)] font-semibold tracking-[.18em] text-[#4F6BFF]">0{i + 1}</span>
                        <h3 className="text-balance text-[calc(var(--k)*9.6cqw)] font-semibold leading-tight tracking-tight text-[#0a0a0a]">{s.n}</h3>
                        <i className="mt-[4cqw] block h-0.5 w-[9cqw] bg-gradient-to-r from-transparent via-[#4F6BFF] to-transparent" />
                      </div>
                      <div className="pend-face pend-back">
                        <h3 className="text-[calc(var(--k)*8cqw)] font-semibold leading-tight tracking-tight text-[#0a0a0a]">{s.n}</h3>
                        <p className="text-[calc(var(--k)*5.2cqw)] leading-[1.4] text-neutral-600">{s.d}</p>
                        <b className="text-[calc(var(--k)*3.7cqw)] font-semibold uppercase tracking-[.16em] text-[#4F6BFF]">What you get</b>
                        <ul className="grid gap-[1.8cqw]">{s.l.map((x) => <li key={x} className="relative pl-[5cqw] text-[calc(var(--k)*5cqw)] leading-[1.3] text-[#0a0a0a] before:absolute before:left-0 before:top-[.6em] before:h-[1.5px] before:w-[3cqw] before:bg-[#4F6BFF]">{x}</li>)}</ul>
                        <div className="flex flex-wrap gap-[1.5cqw]">{s.t.map((x) => <span key={x} className="rounded-full border border-indigo-200 bg-white px-[2.4cqw] py-[.5cqw] text-[calc(var(--k)*3.7cqw)] text-neutral-500">{x}</span>)}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>


        <div id="process" className="mx-auto mt-24 max-w-4xl scroll-mt-20">
          <h2 className="mb-3 text-center text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl">From idea to live product</h2>
          <p className="mx-auto mb-8 max-w-xl text-center text-sm text-neutral-500">A standard delivery cycle in four steps, broken down into the eight stages of the full project lifecycle.</p>
          <ol className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_CYCLE.map((c, i) => (
              <li key={c.t} className="spot rounded-2xl border border-black/[.07] bg-white p-4">
                <span className="text-[11px] font-semibold tracking-widest text-[#4F6BFF]">0{i + 1}</span>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-[#0a0a0a]">{c.t}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">{c.d}</p>
              </li>
            ))}
          </ol>
          <div className="divide-y divide-black/[.07] rounded-2xl border border-black/[.07] bg-white">
            {LIFECYCLE_STAGES.map((st) => (
              <details key={st.id} className="group p-5 transition-colors open:bg-indigo-50/30 hover:bg-neutral-50/70">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left">
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-widest text-[#4F6BFF]">{st.stageNumber} · {st.phaseCategory}</span>
                    <span className="mt-1 block text-sm font-semibold text-[#0a0a0a] sm:text-base">{st.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-neutral-500 sm:text-sm">{st.objective}</span>
                  </span>
                  <span className="mt-1 text-[#4F6BFF] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-neutral-600">
                  <p>{st.whatHappens}</p>
                  <ul className="space-y-2">
                    {st.technicalDecisions.map((d) => (<li key={d.decision}><b className="font-semibold text-[#0a0a0a]">{d.decision}.</b> {d.impact}</li>))}
                  </ul>
                  <p><b className="font-semibold text-[#0a0a0a]">Watch out for:</b> {st.criticalConsiderations}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {st.deliverables.map((d) => (<li key={d} className="rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-medium text-indigo-700">{d}</li>))}
                    {st.technologiesInvolved.map((d) => (<li key={d} className="rounded-md border border-black/[.06] bg-white px-2 py-1 text-[11px] font-medium text-neutral-600">{d}</li>))}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </div>

        <div id="faq" className="mx-auto mt-24 max-w-3xl scroll-mt-20">
          <h2 className="mb-8 text-center text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl">Frequently asked questions</h2>
          <div className="divide-y divide-black/[.07] rounded-2xl border border-black/[.07] bg-white">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group p-5 transition-colors open:bg-indigo-50/30 hover:bg-neutral-50/70">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left"><h3 className="text-sm font-semibold text-[#0a0a0a] sm:text-base">{q}</h3><span className="text-[#4F6BFF] transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
