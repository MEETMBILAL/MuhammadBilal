"use client";

import Link from "next/link";
import { HEADLINE } from "@/lib/site";
import { motion, useReducedMotion } from "motion/react";
import { MapPin, Rocket } from "lucide-react";
import type { ReactNode } from "react";

/* ---------- Orbit icons (position = % of the card) ---------- */

type Orbit = { x: number; y: number; label: string; icon: ReactNode };

const orbit: Orbit[] = [
  {
    x: 22,
    y: 19,
    label: "Slack",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5">
        <rect x="9" y="2" width="3" height="8" rx="1.5" fill="#36C5F0" />
        <rect x="14" y="9" width="8" height="3" rx="1.5" fill="#2EB67D" />
        <rect x="12" y="14" width="3" height="8" rx="1.5" fill="#ECB22E" />
        <rect x="2" y="12" width="8" height="3" rx="1.5" fill="#E01E5A" />
      </svg>
    ),
  },
  {
    x: 12.5,
    y: 37,
    label: "Pinwheel",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" strokeWidth="3" strokeLinecap="round">
        <path d="M12 3v7" stroke="#EA4335" />
        <path d="M4 16l6-3.5" stroke="#4285F4" />
        <path d="M20 16l-6-3.5" stroke="#34A853" />
        <path d="M12 21v-5" stroke="#FBBC04" />
      </svg>
    ),
  },
  {
    x: 8.7,
    y: 57,
    label: "Mailchimp",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6">
        <circle cx="12" cy="12" r="10" fill="#FFE01B" />
        <circle cx="9.5" cy="10.5" r="1.4" fill="#241C15" />
        <circle cx="14.5" cy="10.5" r="1.4" fill="#241C15" />
        <path d="M8 15c2.5 2 5.500 2 8 0" stroke="#241C15" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    x: 27,
    y: 70.7,
    label: "Google Ads",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5">
        <path d="M9 3l-7 12a3 3 0 005 3l7-12z" fill="#FBBC04" />
        <path d="M15 3a3 3 0 014 1l3 5.500a3 3 0 01-5 3z" fill="#4285F4" transform="translate(-1 1)" />
        <circle cx="5.500" cy="18.500" r="2.800" fill="#34A853" />
      </svg>
    ),
  },
  {
    x: 26,
    y: 47.6,
    label: "Meta",
    icon: (
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="#0866FF" strokeWidth="2.800" strokeLinecap="round">
        <path d="M6.500 16.500c-2 0-3-1.700-3-4.500 0-3 1.500-6 3.500-6 3 0 7 9.500 10 9.500 2 0 3.500-2 3.500-5s-1.500-4.500-3.500-4.500c-3 0-7 9.500-10 9.500" />
      </svg>
    ),
  },
  {
    x: 77.7,
    y: 19,
    label: "Zapier",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" stroke="#FF4F00" strokeWidth="3" strokeLinecap="round">
        <path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600L5.600 18.400" />
      </svg>
    ),
  },
  {
    x: 87,
    y: 37.6,
    label: "AWS",
    icon: (
      <span className="flex flex-col items-center leading-none">
        <b className="text-[11px] font-extrabold text-[#232F3E]">aws</b>
        <svg viewBox="0 0 24 6" className="mt-0.5 w-4">
          <path d="M2 2c6 4 14 4 20 0" stroke="#FF9900" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </span>
    ),
  },
  {
    x: 74,
    y: 47.6,
    label: "Linear",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="#2F5BFF">
        <rect x="4" y="3" width="16" height="4.500" rx="2.200" />
        <rect x="4" y="9.800" width="11" height="4.500" rx="2.200" />
        <rect x="4" y="16.500" width="5" height="4.500" rx="2.200" />
      </svg>
    ),
  },
  {
    x: 91.5,
    y: 57,
    label: "ClickUp",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 15l5-4 3 2.500 3-2.500 5 4" stroke="#7B68EE" />
        <path d="M6 19c3.500 3 8.500 3 12 0" stroke="#FF02A0" />
        <path d="M7 9l5-4 5 4" stroke="#0AF" />
      </svg>
    ),
  },
  {
    x: 80.5,
    y: 71,
    label: "Airtable",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5">
        <path d="M12 3L2 7.200l10 4.200 10-4.200z" fill="#FFBF00" />
        <path d="M12 13v8l9-3.800V9.200z" fill="#F82B60" />
        <path d="M11 13v8l-9-3.800V9.200z" fill="#18BFFF" />
      </svg>
    ),
  },
];

const trusted = [
  { name: "Next.js", color: "#0a0a0a", cls: "text-[15px] font-bold tracking-tight" },
  { name: "React", color: "#0891B2", cls: "text-[15px] font-semibold" },
  { name: "TypeScript", color: "#3178C6", cls: "text-[15px] font-semibold" },
  { name: "Python", color: "#3776AB", cls: "text-[15px] font-semibold" },
  { name: "Django", color: "#0C4B33", cls: "text-[15px] font-bold" },
  { name: "Tailwind CSS", color: "#06B6D4", cls: "text-[15px] font-semibold" },
  { name: "SQLite", color: "#0F80CC", cls: "text-[15px] font-semibold" },
  { name: "Vercel", color: "#0a0a0a", cls: "text-[15px] font-bold" },
];



/* ---------- Component ---------- */

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white px-4 pb-12 pt-5 font-sans text-[#0a0a0a] sm:px-8 flex flex-col justify-between">
      {/* Concentric rings with travelling arcs */}
      <svg
        aria-hidden
        viewBox="0 0 676 447"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 size-full"
      >
        {[95, 160, 225, 290, 360, 440].map((r) => (
          <circle key={r} cx="338" cy="240" r={r} fill="none" stroke="#ECEEF3" strokeWidth="1" />
        ))}
        {[
          { r: 160, dash: "70 940", dur: 70, rev: false },
          { r: 290, dash: "150 1670", dur: 110, rev: true },
          { r: 360, dash: "190 2070", dur: 140, rev: false },
        ].map((a) => (
          <circle
            key={a.r}
            cx="338"
            cy="240"
            r={a.r}
            fill="none"
            stroke="#4F6BFF"
            strokeOpacity=".7"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray={a.dash}
            className="[transform-box:view-box] origin-[338px_240px] motion-reduce:animate-none"
            style={{
              animation: `orbit-spin ${a.dur}s linear infinite ${a.rev ? "reverse" : "normal"}`,
            }}
          />
        ))}
      </svg>

        {/* Orbiting integrations (hidden on small screens) */}
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {orbit.map((o, i) => (
            <motion.div
              key={o.label}
              title={o.label}
              initial={reduce ? false : { opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 + i * 0.06, type: "spring", stiffness: 260, damping: 20 }}
              style={{ left: `${o.x}%`, top: `${o.y}%` }}
              className="absolute grid size-[38px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-[0_2px_10px_rgba(20,30,60,.10),0_0_0_1px_rgba(20,30,60,.04)]"
            >
              {o.icon}
            </motion.div>
          ))}
        </div>



        {/* Centre content */}
        <div className="relative z-10 mx-auto mt-16 flex max-w-[460px] flex-col items-center text-center sm:mt-20">
          <div className="flex items-center gap-3 text-[11px] text-neutral-500">
            <span className="flex items-center gap-1"><MapPin className="size-3 text-[#4285F4]" /> Bahawalpur, Pakistan</span>
            <span className="flex items-center gap-1"><Rocket className="size-3 text-[#00B67A]" /> Open to remote work</span>
          </div>

          <h1 className="mt-4 text-balance text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[44px]">
            Muhammad Bilal<span className="sr-only"> | Full Stack Engineer</span>
          </h1>
          <p role="doc-subtitle" className="mt-3 text-balance text-[13px] font-semibold leading-[1.45] text-[#4F6BFF]">{HEADLINE}</p>
          <p className="mt-3 max-w-[400px] text-[12.5px] leading-[1.55] text-neutral-500">
            Muhammad Bilal is a Full Stack Engineer in Bahawalpur, Pakistan, building SaaS platforms and client web apps with Next.js, TypeScript and Python/Django. He shipped six production and client projects in six months, including EVT SaaS, a live AI estimation platform.
          </p>

          <div className="mt-6 flex items-center gap-2 text-[12px] font-medium">
            <Link
              href="/#contact"
              className="rounded-lg bg-black px-4 py-2.5 text-white shadow-sm hover:bg-neutral-800"
            >
              Hire me
            </Link>
            <Link
              href="/#projects"
              className="rounded-lg border border-black/10 bg-white px-4 py-2.5 shadow-sm hover:bg-neutral-50"
            >
              View projects
            </Link>
          </div>
        </div>

        {/* Notification stack */}
        <div className="relative z-10 mx-auto mt-9 w-full max-w-[290px]">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 -z-10 h-40 w-[420px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(closest-side,rgba(96,150,255,.35),transparent)] blur-xl"
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
            className="relative"
          >
            <Card className="relative z-30 -ml-2 w-[calc(100%+16px)] py-2.5" avatar="#d97b4a" badge="bg-indigo-500">
              <p className="text-[11px]">
                <b className="font-semibold">EVT SaaS</b> deployed to{" "}
                <b className="font-semibold">production</b>
              </p>
              <p className="text-[9px] text-neutral-400">EasyEstimate · Live on Vercel</p>
            </Card>

            <Card className="relative z-20 mt-1.5 py-2" avatar="#c2653a" badge="bg-green-500" menu>
              <p className="text-[11px] font-semibold">Muhammad Bilal</p>
              <p className="text-[9px] text-neutral-400">
                Full Stack Engineer · <span className="text-neutral-400">@meetmbilal</span>
              </p>
            </Card>

            <div className="relative z-10 mx-auto -mt-1 flex w-[88%] items-center gap-2 rounded-lg border border-black/[.06] bg-white px-2.5 py-2 shadow-[0_6px_18px_rgba(20,30,60,.08)]">
              <svg viewBox="0 0 24 24" className="size-4 shrink-0">
                <path d="M2 6l10 7 10-7v12H2z" fill="#fff" stroke="#EA4335" strokeWidth="1.600" />
                <path d="M2 6l10 7 10-7" fill="none" stroke="#EA4335" strokeWidth="1.600" />
              </svg>
              <div>
                <p className="text-[10px] font-semibold">After Concept</p>
                <p className="text-[8px] text-neutral-400">Delivered 6 production &amp; client projects</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trusted by */}
        <div className="relative z-10 mt-14 text-center sm:mt-16">
          <p className="text-[10px] text-neutral-400">Built with the stack I ship in production</p>
          <ul className="mx-auto mt-5 flex max-w-[760px] flex-wrap items-center justify-center gap-x-8 gap-y-3 text-neutral-500">
            {trusted.map((t) => (
              <li key={t.name} className={t.cls} style={{ color: t.color }}>
                {t.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
  );
}

function Card({
  children,
  className = "",
  avatar,
  badge,
  menu,
}: {
  children: ReactNode;
  className?: string;
  avatar: string;
  badge: string;
  menu?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-2.5 rounded-lg border border-black/[.06] bg-white px-2.5 shadow-[0_8px_24px_rgba(20,30,60,.10)] ${className}`}
    >
      <span className="relative shrink-0">
        <span className="block size-6 rounded-full ring-2 ring-white" style={{ background: avatar }} />
        <span className={`absolute -right-0.5 -top-0.5 size-2.5 rounded-full ring-2 ring-white ${badge}`} />
      </span>
      <div className="min-w-0 flex-1">{children}</div>
      {menu && <span className="text-neutral-400 text-xs leading-none">⋮</span>}
    </div>
  );
}
