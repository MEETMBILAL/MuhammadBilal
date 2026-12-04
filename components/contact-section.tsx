"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import ContactForm from "@/components/contact-form";
import { CV_URL, LOCATION, AVAILABILITY, RESPONSE_TIME } from "@/lib/data/extra";

const EMAIL = "dmbilaldev@gmail.com";
const PORTFOLIO_URL = "https://linkedin.com/in/meetmbilal";
const PHONE = "+92 309 3146450";
const CARDS = [
  ["Email", EMAIL, `mailto:${EMAIL}`],
  ["Phone", PHONE, "tel:+923093146450"],
  ["Location", LOCATION, ""],
  ["LinkedIn", "linkedin.com/in/meetmbilal", "https://linkedin.com/in/meetmbilal"],
  ["GitHub", "github.com/meetmbilal", "https://github.com/meetmbilal"],
  ["Availability", AVAILABILITY, ""],
];
const ASSURANCES = [
  "No account managers or outsourced handoffs. You work directly with the developer writing your code.",
  "Projects are structured into clear phases with live staging reviews before each milestone release.",
  "All Git repositories, documentation, and cloud credentials remain under your full ownership from day one.",
];

/** Orbit ring radii for the decorative background */
const RINGS = [220, 320, 420];

export default function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) => ({
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay },
    },
  });

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-24 sm:py-32"
    >
      {/* Decorative orbit rings */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {RINGS.map((r) => (
          <circle
            key={r}
            cx="50%"
            cy="50%"
            r={r}
            fill="none"
            stroke="white"
            strokeWidth="1"
            strokeOpacity="0.04"
          />
        ))}
      </svg>

      {/* Content */}
      <div className="relative mx-auto max-w-2xl px-6 text-center sm:px-8">
        {/* Label */}
        <motion.p
          className="mb-6 text-xs font-semibold uppercase tracking-widest text-indigo-300"
          variants={fadeUp(0)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          Get in Touch
        </motion.p>

        {/* Headline */}
        <motion.h2
          className="mb-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          variants={fadeUp(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          Let&apos;s build something together.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          className="mb-10 text-base leading-relaxed text-neutral-400 sm:text-lg"
          variants={fadeUp(0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          Whether you are planning an MVP launch, building an internal web application to automate operations, or need high-fidelity React implementation from Figma designs, I can help you define the exact scope, eliminate unnecessary complexity, and deliver clean, production-ready code.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          variants={fadeUp(0.21)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Primary */}
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0a0a0a] transition-opacity duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Send me an email
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>

          {/* Secondary */}
          <a
            href={PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            LinkedIn profile
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            href={CV_URL}
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Download CV
            <Download size={14} aria-hidden="true" />
          </a>
        </motion.div>

        {/* Response note */}
        <motion.p
          className="mt-7 text-xs text-neutral-400"
          variants={fadeUp(0.28)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {RESPONSE_TIME}. Direct email: dmbilaldev@gmail.com
        </motion.p>

        <motion.ul className="mt-10 grid gap-2 text-left sm:grid-cols-3" variants={fadeUp(0.34)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          {ASSURANCES.map((a) => (
            <li key={a} className="rounded-xl border border-white/10 bg-white/[.03] p-4 text-xs leading-relaxed text-neutral-400">{a}</li>
          ))}
        </motion.ul>

        <motion.ul className="mt-6 grid gap-2 text-left sm:grid-cols-2 lg:grid-cols-3" variants={fadeUp(0.4)} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}>
          {CARDS.map(([k, v, h]) => (
            <li key={k} className="rounded-xl border border-white/10 bg-white/[.03] p-4">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-indigo-300">{k}</span>
              {h ? <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel={h.startsWith("http") ? "me noopener noreferrer" : undefined} className="mt-1 block break-words text-sm font-medium text-white hover:text-indigo-200">{v}</a> : <span className="mt-1 block text-sm font-medium text-white">{v}</span>}
            </li>
          ))}
        </motion.ul>

        <ContactForm />
      </div>
    </section>
  );
}
