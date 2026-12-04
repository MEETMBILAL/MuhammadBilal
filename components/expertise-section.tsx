"use client";

import { motion, useReducedMotion } from "motion/react";
import { Layers, Server, Cpu, Wrench, type LucideIcon } from "lucide-react";
import { TECHNICAL_TOOLKIT } from "@/lib/data/credentials";
import { SKILL_DETAILS } from "@/lib/data/extra";

type Capability = { icon: LucideIcon; title: string; description: string; items: readonly { name: string; level: string }[] };

const detail = (name: string) => SKILL_DETAILS.find((d) => name.toLowerCase().startsWith(d.name.toLowerCase().split(" ")[0]))?.desc;

const capabilities: Capability[] = [
  { icon: Layers, title: "Frontend Architecture", description: "Typed, responsive, component-driven interfaces built with the React and Next.js ecosystem.", items: TECHNICAL_TOOLKIT.frontend },
  { icon: Server, title: "Backend, APIs & Databases", description: "Python/Django services, REST contracts, authentication and relational data modeling.", items: TECHNICAL_TOOLKIT.backend },
  { icon: Cpu, title: "AI-Assisted Development & Practices", description: "AI-assisted development with clean code rigor, accessibility and cross-browser QA.", items: TECHNICAL_TOOLKIT.aiAndPractices },
  { icon: Wrench, title: "Cloud, Tools & DevOps", description: "Version control, edge hosting, build tooling and design handoff.", items: TECHNICAL_TOOLKIT.toolsAndDeployment },
];

export default function ExpertiseSection() {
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
    <section id="expertise" aria-label="What I work with" className="w-full bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="flex flex-col gap-14 lg:flex-row lg:gap-20">
          {/* Left — heading */}
          <div className="lg:w-[38%] lg:shrink-0">
            <motion.p
              className="mb-4 eyebrow"
              variants={fadeUp(0)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              Expertise
            </motion.p>

            <motion.h2
              className="mb-5 text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl"
              variants={fadeUp(0.07)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              Technical expertise
            </motion.h2>

            <motion.p
              className="text-sm leading-relaxed text-neutral-500 sm:text-base"
              variants={fadeUp(0.14)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              The complete toolkit behind six production and client projects, with how I use each tool.
            </motion.p>
          </div>

          {/* Right — capability list */}
          <div className="flex flex-col divide-y divide-black/[.06] lg:w-[62%]">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                className="group spot -mx-3 flex items-start gap-4 rounded-2xl border border-transparent px-3 py-5"
                variants={fadeUp(0.1 + i * 0.07)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
              >
                {/* Icon */}
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[.07] bg-indigo-50/60 transition-colors duration-200 group-hover:border-black/[.14] group-hover:bg-neutral-100">
                  <cap.icon
                    size={15}
                    className="text-[#4F6BFF]"
                    aria-hidden="true"
                    strokeWidth={1.75}
                  />
                </div>

                {/* Text */}
                <div>
                  <h3 className="mb-0.5 text-sm font-semibold text-[#0a0a0a]">
                    {cap.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-neutral-500">
                    {cap.description}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {cap.items.map((it) => (
                      <li key={it.name} title={detail(it.name) ?? it.level} className="rounded-md border border-black/[.06] bg-white px-2 py-1 text-[11px] font-medium text-neutral-700">
                        {it.name} <span className="font-normal text-neutral-400">· {it.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
