"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SECTIONS, EMAIL, GITHUB, LINKEDIN } from "@/lib/site";

const id = (href: string) => href.split("#")[1];

export default function Navbar() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hover, setHover] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (y < 200) setActive("");
      if (!open) { if (y > last + 8 && y > 480) setHidden(true); else if (y < last - 8 || y < 480) setHidden(false); }
      last = y;
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [open]);

  useEffect(() => {
    if (!home) { setActive(""); return; }
    const els = [...SECTIONS.map((s) => id(s.href)), "contact"].map((i) => document.getElementById(i)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [home]);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.header animate={{ y: hidden ? -96 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 30 }} className="pointer-events-none fixed inset-x-0 top-0 z-[60] flex justify-center px-3 pt-3 sm:pt-4">
        <nav aria-label="Primary" className={`pointer-events-auto relative flex h-12 w-full max-w-[800px] items-center justify-between rounded-full border pl-5 pr-1.5 backdrop-blur-xl transition-[background-color,box-shadow,border-color] duration-300 ${scrolled || open ? "border-black/[.08] bg-white/85 shadow-[0_10px_34px_rgba(20,30,60,.10)]" : "border-black/[.05] bg-white/55"}`}>
          <Link href="/" aria-label="Muhammad Bilal, home" className="text-[22px] italic leading-none text-[#0a0a0a]" style={{ fontFamily: "var(--font-sign), cursive" }}>Muhammad Bilal</Link>

          <ul className="hidden items-center md:flex" onMouseLeave={() => setHover(null)}>
            {SECTIONS.map((s) => {
              const on = active === id(s.href);
              return (
                <li key={s.href} className="relative">
                  <Link href={s.href} onMouseEnter={() => setHover(s.href)} onFocus={() => setHover(s.href)} onBlur={() => setHover(null)} aria-current={on ? "location" : undefined}
                    className={`relative block px-3.5 py-2 text-[13px] font-medium transition-colors ${on ? "text-[#0a0a0a]" : "text-neutral-500 hover:text-[#0a0a0a]"}`}>
                    {hover === s.href && <motion.span layoutId="nav-hover" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-neutral-900/[.06]" />}
                    {s.label}
                    {on && <motion.span layoutId="nav-dot" transition={{ type: "spring", stiffness: 420, damping: 32 }} className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#4F6BFF]" />}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1">
            <Link href="/#contact" className="group hidden h-9 items-center gap-1.5 rounded-full bg-[#0a0a0a] pl-4 pr-3 text-[13px] font-medium text-white transition-colors hover:bg-[#4F6BFF] md:inline-flex">
              Contact <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="relative grid size-9 place-items-center rounded-full hover:bg-neutral-900/[.06] md:hidden">
              <span className={`absolute h-px w-[18px] bg-[#0a0a0a] transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3.5px]"}`} />
              <span className={`absolute h-px w-[18px] bg-[#0a0a0a] transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3.5px]"}`} />
            </button>
          </div>
          <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute -bottom-px left-8 right-8 h-px origin-left bg-[#4F6BFF]" />
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" role="dialog" aria-label="Menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[55] flex flex-col bg-white/95 px-7 pb-8 pt-28 backdrop-blur-2xl md:hidden">
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {[...SECTIONS, { label: "Contact", href: "/#contact" }].map((s, i) => (
                <motion.li key={s.href} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
                  <Link href={s.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-black/[.06] py-3.5 text-[32px] font-semibold tracking-tight text-[#0a0a0a] active:text-[#4F6BFF]">
                    <span className="text-xs font-medium text-[#4F6BFF]" style={{ fontFamily: "var(--font-mono-ui), monospace" }}>0{i + 1}</span>{s.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex flex-wrap items-center justify-between gap-3 text-sm text-neutral-500">
              <a href={`mailto:${EMAIL}`} className="font-medium text-[#0a0a0a]">{EMAIL}</a>
              <span className="flex gap-4"><a href={GITHUB} rel="me noopener noreferrer" target="_blank">GitHub</a><a href={LINKEDIN} rel="me noopener noreferrer" target="_blank">LinkedIn</a></span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
