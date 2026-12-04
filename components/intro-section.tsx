"use client";

import Image from "next/image";
import JsonLd from "@/components/json-ld";
import { motion } from "motion/react";
import { ABOUT, EMAIL, HEADLINE } from "@/lib/site";
import { STATS, AVAILABILITY, CV_URL, LOCATION, TIMEZONE } from "@/lib/data/extra";

const chips = ["Next.js", "TypeScript", "Python", "Django", "REST APIs", "SQLite", "Tailwind CSS"];

export default function IntroSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="w-full bg-white py-24 sm:py-32">
      <JsonLd data={{ "@type": "AboutPage", name: "About Muhammad Bilal", about: { "@id": "https://muhammaddbilal.vercel.app/#person" }, description: ABOUT }} />
      <div className="mx-auto grid max-w-5xl gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <motion.div className="self-start lg:sticky lg:top-28" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }}>
          <figure className="relative mx-auto mb-8 w-full max-w-[300px] lg:mx-0 lg:max-w-[340px]">
            <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-[#4F6BFF]/25 via-[#7C5CFF]/10 to-[#00B67A]/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-black/[.08] bg-white p-2 shadow-[0_24px_60px_-22px_rgba(79,107,255,.5)]">
              <Image src="/muhammad-bilal.jpg" alt="Portrait of Muhammad Bilal, Full Stack Engineer, wearing a navy suit and tie" width={400} height={400} sizes="(min-width: 1024px) 340px, 300px" className="aspect-[4/5] w-full rounded-[1.25rem] object-cover object-[50%_20%]" />
              <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-2.5 backdrop-blur-md">
                <span className="min-w-0"><span className="block truncate text-sm font-semibold text-[#0a0a0a]">Muhammad Bilal</span><span className="block truncate text-[11px] text-neutral-500">Full Stack Engineer</span></span>
                <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-emerald-700"><span className="size-1.5 rounded-full bg-[#00B67A]" aria-hidden="true" />Open to work</span>
              </figcaption>
            </div>
          </figure>
          <p className="mb-4 eyebrow">About</p>
          <h2 id="about-title" className="text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl">I build products that hold up in production.</h2>
          <p className="mt-4 text-sm font-medium leading-relaxed text-neutral-500">{HEADLINE}</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay: 0.1 }}>
          <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
            {ABOUT}{" "}
            <a href={`mailto:${EMAIL}`} className="font-semibold text-[#4F6BFF] underline-offset-4 hover:underline">{EMAIL}</a>.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li key={c} className="spot cursor-default rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-medium text-indigo-700">{c}</li>
            ))}
          </ul>
          <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {STATS.map((x) => (
              <div key={x.l} className="spot rounded-2xl border border-black/[.07] bg-white p-4">
                <dt className="sr-only">{x.l}</dt>
                <dd className="text-3xl font-semibold tracking-tight text-[#0a0a0a]">{x.n}</dd>
                <p className="mt-1 text-xs leading-snug text-neutral-500" aria-hidden="true">{x.l}</p>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-neutral-500">{LOCATION} ({TIMEZONE}) · {AVAILABILITY}. <a href={CV_URL} download className="font-semibold text-[#4F6BFF] underline-offset-4 hover:underline">Download my CV</a></p>
        </motion.div>
      </div>
    </section>
  );
}
