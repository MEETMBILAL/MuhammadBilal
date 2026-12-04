"use client";

import JsonLd from "@/components/json-ld";
import { VERIFIED_EXPERIENCE, VERIFIED_EDUCATION } from "@/lib/data/credentials";
import { JOURNEY } from "@/lib/data/extra";
import { motion, useReducedMotion } from "motion/react";

type ExperienceEntry = { role: string; company: string; period: string; type?: string; summary: string; bullets: string[]; tech?: string[] };

const entries: ExperienceEntry[] = [
  ...VERIFIED_EXPERIENCE.map((e) => ({ role: e.role, company: `${e.company} · ${e.location}`, period: e.duration, type: e.type, summary: e.summary, bullets: e.bulletPoints, tech: e.technologies })),
  { role: VERIFIED_EDUCATION.degree, company: `${VERIFIED_EDUCATION.institution} · ${VERIFIED_EDUCATION.location}`, period: "Education · Expected 2027", summary: VERIFIED_EDUCATION.backgroundSummary, bullets: [] },
];

export default function ExperienceSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
    },
  });

  return (
    <section id="experience" className="w-full bg-[#fafafa] py-24 sm:py-32">
      <JsonLd data={{ "@type": "Person", "@id": "https://muhammaddbilal.vercel.app/#person", hasOccupation: { "@type": "Occupation", name: "Full Stack Engineer", skills: "React, Next.js, TypeScript, Python, Django, REST APIs, SQLite" }, worksFor: { "@type": "Organization", name: "After Concept" }, alumniOf: { "@type": "EducationalOrganization", name: "Army Public School & College (APSNMC), Bahawalpur" } }} />
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        {/* Header */}
        <motion.p
          className="mb-4 eyebrow"
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          Experience
        </motion.p>

        <motion.h2
          className="mb-14 text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl"
          variants={fadeUp(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          Experience, education and journey
        </motion.h2>

        {/* Timeline */}
        <div className="relative pl-6">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-2 h-[calc(100%-16px)] w-px bg-black/[.08]"
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {entries.map((entry, i) => (
              <motion.div
                key={entry.role + entry.period}
                className="relative"
                variants={fadeUp(0.1 + i * 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {/* Dot marker */}
                <div
                  className="absolute -left-6 top-1.5 flex h-4 w-4 -translate-x-[calc(50%-0.5px)] items-center justify-center rounded-full border-2 border-white bg-[#4F6BFF] ring-1 ring-black/[.08]"
                  aria-hidden="true"
                />

                {/* Entry card */}
                <div className="spot rounded-2xl border border-black/[.07] bg-white p-6 shadow-[0_4px_20px_rgba(20,30,60,.04)]">
                  {/* Meta row */}
                  <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-[#0a0a0a]">
                        {entry.role}
                      </h3>
                      <p className="mt-0.5 text-sm text-neutral-500">
                        {entry.company}
                      </p>
                    </div>
                    <span className="rounded-full border border-black/[.07] bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-500">
                      {entry.period}
                    </span>
                  </div>

                  {entry.type && <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-[#4F6BFF]">{entry.type}</p>}
                  <p className="mb-4 text-sm leading-relaxed text-neutral-600">{entry.summary}</p>
                  {/* Bullets */}
                  <ul className="flex flex-col gap-2" role="list">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm leading-relaxed text-neutral-500"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#4F6BFF]"
                          aria-hidden="true"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {entry.tech && <ul className="mt-5 flex flex-wrap gap-1.5">{entry.tech.map((t) => <li key={t} className="rounded-md border border-black/[.06] bg-neutral-50 px-2 py-1 text-[11px] font-medium text-neutral-600">{t}</li>)}</ul>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="mb-2 text-xl font-semibold tracking-tight text-[#0a0a0a] sm:text-2xl">How I got here</h3>
          <p className="mb-8 text-sm text-neutral-500">My journey, one step at a time.</p>
          <ol className="grid gap-3 sm:grid-cols-2">
            {JOURNEY.map((j, i) => (
              <li key={j.t} className="spot rounded-2xl border border-black/[.07] bg-white p-5">
                <span className="text-[11px] font-semibold tracking-widest text-[#4F6BFF]">{String(i + 1).padStart(2, "0")} · {j.k}</span>
                <h4 className="mt-1 text-sm font-semibold text-[#0a0a0a]">{j.t}</h4>
                <p className="mt-1 text-sm leading-relaxed text-neutral-500">{j.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
