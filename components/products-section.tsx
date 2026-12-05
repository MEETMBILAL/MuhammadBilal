"use client";

import { useState } from "react";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import { SITE } from "@/lib/site";
import { SERVICES_DATA } from "@/lib/data/services";
import { OTHER_SERVICES, RESPONSE_TIME } from "@/lib/data/extra";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Cpu, Sparkles, Users, Zap } from "lucide-react";

/* ---------- Mini Card Data ---------- */

type FeatureCard = {
  id: string;
  category: string;
  title: string;
  description: string;
  imageSrc: string;
  badge: {
    label: string;
    color: string;
    dotColor: string;
  };
  metrics: { label: string; value: string };
  tags: string[];
};

const GROUPS = ["All Services", "SaaS & Full-Stack", "Frontend & Backend", "Websites & Performance"];
const BADGES = [
  { color: "bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70", dotColor: "bg-[#4F6BFF]" },
  { color: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/70", dotColor: "bg-[#00B67A]" },
  { color: "bg-sky-50 text-sky-700 ring-1 ring-sky-200/70", dotColor: "bg-[#0284c7]" },
];
const FEATURE_CARDS: (FeatureCard & { group: string; audience: string; problem: string; items: string[]; steps: string[] })[] = SERVICES_DATA.map((x, i) => ({
  id: x.id, category: `Service ${x.categoryNumber}`, title: x.title, description: x.deliverableSummary, imageSrc: "",
  badge: { label: i < 2 ? "SaaS & Full-Stack" : i < 4 ? "Engineering" : "Websites", ...BADGES[i < 2 ? 0 : i < 4 ? 1 : 2] },
  metrics: { label: "Stack", value: x.technologies.slice(0, 2).join(" + ") }, tags: x.technologies,
  group: i < 2 ? GROUPS[1] : i < 4 ? GROUPS[2] : GROUPS[3], audience: x.targetAudience, problem: x.businessProblem, items: x.deliverableItems, steps: x.projectWorkflow.split(" → "),
}));

const PILL_CATEGORIES = GROUPS;

export default function ProductsSection() {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState("All Services");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const filteredCards = activeTab === "All Services" ? FEATURE_CARDS : FEATURE_CARDS.filter((c) => c.group === activeTab);

  return (
    <section
      id="services"
      aria-label="Services"
      className="relative w-full overflow-hidden bg-[#fafafa] py-20 sm:py-28 font-sans text-[#0a0a0a] border-t border-black/[.05]"
    >
      {/* Background soft ambient orbital circles matching Section 1 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden opacity-60"
      >
        <svg
          viewBox="0 0 1000 600"
          className="size-full max-w-[1400px]"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="500" cy="300" r="180" fill="none" stroke="#ECEEF3" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="500" cy="300" r="320" fill="none" stroke="#ECEEF3" strokeWidth="1" />
          <circle cx="500" cy="300" r="460" fill="none" stroke="#ECEEF3" strokeWidth="1" strokeDasharray="8 8" />
          <circle
            cx="500"
            cy="300"
            r="320"
            fill="none"
            stroke="#4F6BFF"
            strokeOpacity=".2"
            strokeWidth="1.5"
            strokeDasharray="90 1200"
            className="[transform-box:view-box] origin-[500px_300px] motion-reduce:animate-none"
            style={{
              animation: "orbit-spin 60s linear infinite",
            }}
          />
        </svg>
      </div>

      <JsonLd data={{ "@type": "ItemList", name: "Services offered by Muhammad Bilal", itemListElement: FEATURE_CARDS.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Service", name: c.category, description: c.description, provider: { "@id": `${SITE}/#person` }, areaServed: "Worldwide" } })) }} />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-8">
        {/* Section Header (Clean & Natural) */}
        <div className="mx-auto max-w-[620px] text-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center"
          >
            <span className="eyebrow">Services</span>
          </motion.div>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-balance text-[32px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[42px]"
          >
            What I can build for you
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-3.5 text-[14px] leading-[1.6] text-neutral-500 sm:text-[15px]"
          >
            SaaS MVP development, web applications, React/Next.js frontends and Django APIs. I solve operational, product and conversion bottlenecks with modern, maintainable code: SaaS MVPs, web applications, frontends and APIs.
          </motion.p>

          {/* Interactive filter pills */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {PILL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-4 py-1.5 text-[12px] font-medium transition-all ${
                  activeTab === cat
                    ? "bg-black text-white shadow-sm"
                    : "border border-black/[.06] bg-white text-neutral-600 hover:bg-neutral-100/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Mini Image Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card, idx) => {
            const isHovered = hoveredCard === card.id;

            return (
              <motion.div
                key={card.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-black/[.07] bg-white p-5 shadow-[0_4px_20px_rgba(20,30,60,.04)] spot"
              >
                <div>
                  {/* Top card metadata */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${card.badge.color}`}
                    >
                      <span className={`size-1.5 rounded-full ${card.badge.dotColor}`} />
                      {card.badge.label}
                    </span>
                    <span className="text-[12px] font-semibold text-neutral-900">
                      {card.metrics.value}
                    </span>
                  </div>

                  {/* Mini Image Card Frame with subtle animation */}
                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[.05] bg-[#f9fafb]">
                    <ol className="grid h-full content-center gap-1.5 bg-[radial-gradient(circle_at_30%_20%,#e8ecff,transparent_60%),radial-gradient(circle_at_80%_80%,#d9f5ea,transparent_55%)] px-5 py-3">{card.steps.map((st, k) => (<li key={st} className="flex items-center gap-2 text-[11px] font-medium text-neutral-700"><span className="grid size-4 shrink-0 place-items-center rounded-full bg-white text-[9px] font-bold text-[#4F6BFF] ring-1 ring-indigo-200">{k + 1}</span><span className="truncate">{st}</span></li>))}</ol>

                    {/* Subtle gradient overlay to blend into the card naturally */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/[.04] to-transparent" />
                  </div>

                  {/* Card Title & Content */}
                  <div className="mt-5">
                    <p className="text-[11px] font-semibold tracking-wide text-[#4F6BFF] uppercase">
                      {card.category}
                    </p>
                    <h3 className="mt-1 text-[18px] font-semibold tracking-tight text-[#0a0a0a]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.6] text-neutral-500">
                      {card.description}
                    </p>
                    <details className="mt-3">
                      <summary className="cursor-pointer text-[12px] font-semibold text-[#4F6BFF]">Who it is for, the problem and what you get</summary>
                      <dl className="mt-3 space-y-3 text-[12px] leading-relaxed text-neutral-600">
                        <div><dt className="font-semibold text-[#0a0a0a]">Who this is for</dt><dd>{card.audience}</dd></div>
                        <div><dt className="font-semibold text-[#0a0a0a]">The business bottleneck</dt><dd>{card.problem}</dd></div>
                        <div><dt className="font-semibold text-[#0a0a0a]">Finished results include</dt><dd><ul className="mt-1 list-disc space-y-0.5 pl-4">{card.items.map((it) => <li key={it}>{it}</li>)}</ul></dd></div>
                      </dl>
                    </details>
                  </div>
                </div>

                {/* Footer tags & action */}
                <div className="mt-6 border-t border-black/[.05] pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-neutral-900 transition-colors hover:text-[#4F6BFF]"
                  >
                    <span>Enquire about this service</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-neutral-500">Also available: {OTHER_SERVICES.filter((o) => o.n === "UI / UX Design" || o.n === "Maintenance & Support").map((o) => o.n).join(" and ")}. {RESPONSE_TIME}.</p>

        {/* Bottom Banner Card (Matching Section 1 Notification Aesthetics) */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-black/[.06] bg-white px-6 py-5 shadow-[0_8px_24px_rgba(20,30,60,.04)] sm:flex-row sm:px-8"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-xl bg-indigo-50 text-[#4F6BFF] ring-1 ring-indigo-200/50">
              <Zap className="size-5" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-[#0a0a0a]">
                Have a project in mind?
              </p>
              <p className="text-[11px] text-neutral-500">
                Direct communication with the developer writing your code. Reply within 24 hours.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="#projects"
              className="rounded-lg border border-black/10 bg-white px-3.5 py-2 text-[12px] font-medium text-neutral-800 shadow-sm transition hover:bg-neutral-50"
            >
              Case studies
            </Link>
            <Link
              href="#contact"
              className="rounded-lg bg-black px-4 py-2 text-[12px] font-medium text-white shadow-sm transition hover:bg-neutral-800"
            >
              Start a project
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
