"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import JsonLd from "@/components/json-ld";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

type Theme = { bg: string; fg: string; ac: string; on: string; chip: string; oc: string; light?: boolean };
const THEMES: Record<string, Theme> = {
  "evt-saas-easyestimate": { bg: "#0a0e2a", fg: "#fff", ac: "#6B82FF", on: "#050818", chip: "#fff", oc: "#0a0e2a" },
  "land-design-dashboard": { bg: "#f1f6fb", fg: "#0c2233", ac: "#0284c7", on: "#fff", chip: "#fff", oc: "#0c2233", light: true },
  "after-concept-platform": { bg: "#06141d", fg: "#fff", ac: "#38bdf8", on: "#04202e", chip: "#fff", oc: "#06141d" },
  "bookshelf-online": { bg: "#f3f5ff", fg: "#10152e", ac: "#4F6BFF", on: "#fff", chip: "#fff", oc: "#10152e", light: true },
  "tavro-hospitality": { bg: "#04160f", fg: "#fff", ac: "#2fd69a", on: "#03140d", chip: "#fff", oc: "#04160f" },
  "comixhub-platform": { bg: "#f4f1ff", fg: "#1a1236", ac: "#7C5CFF", on: "#fff", chip: "#fff", oc: "#1a1236", light: true },
  "streetsole-eduhub": { bg: "#120a2a", fg: "#fff", ac: "#9B8CFF", on: "#14092e", chip: "#fff", oc: "#120a2a" },
};
const NAV = ["Overview", "Stack", "Role", "Contact"];

export default function ProjectsSection() {
  const router = useRouter();
  const n = PROJECTS.length;
  const [i, setI] = useState(0);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [w, setW] = useState(620);
  const first = useRef<HTMLElement | null>(null);
  const st = useRef({ down: false, sx: 0, moved: 0, hover: false });

  const measure = useCallback(() => { if (first.current) setW(first.current.offsetWidth); }, []);
  useEffect(() => { measure(); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure); }, [measure]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!st.current.hover && !st.current.down && !document.hidden) setI((x) => (x + 1) % n); }, 4800);
    return () => clearInterval(t);
  }, [i, n]);

  const go = (k: number) => { setI(((k % n) + n) % n); setDrag(0); };
  const off = (k: number) => { let o = (((k - i) % n) + n) % n; if (o > n / 2) o -= n; return o; };
  const end = () => {
    if (!st.current.down) return; st.current.down = false; setDragging(false);
    const d = drag; setDrag(0); if (d < -50) go(i + 1); else if (d > 50) go(i - 1);
  };

  return (
    <section id="projects" aria-labelledby="projects-title" className="fp scroll-mt-0">
      <JsonLd data={{ "@type": "ItemList", name: "Projects and case studies", itemListElement: PROJECTS.map((p, k) => ({ "@type": "ListItem", position: k + 1, url: `${SITE}/projects/${p.slug}`, name: p.title })) }} />
      <div className="fp-head">
        <span className="eyebrow">Projects</span>
        <h2 id="projects-title">Featured Projects</h2>
        <p>Production platforms and client builds I engineered and launched. Open any project for the full case study.</p>
      </div>

      <div className="fp-carousel" role="region" aria-roledescription="carousel" aria-label="Featured projects"
        onMouseEnter={() => (st.current.hover = true)} onMouseLeave={() => (st.current.hover = false)}>
        <div className={`fp-track ${dragging ? "dragging" : ""}`} tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); }}
          onPointerDown={(e) => { st.current.down = true; st.current.sx = e.clientX; st.current.moved = 0; }}
          onPointerMove={(e) => {
            if (!st.current.down) return; const d = e.clientX - st.current.sx; st.current.moved = Math.abs(d); setDrag(d);
            if (st.current.moved > 6 && !dragging) { setDragging(true); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }
          }}
          onPointerUp={end} onPointerCancel={end}>
          {PROJECTS.map((p, k) => {
            const t = THEMES[p.slug]; const o = off(k), a = Math.abs(o), step = w * 1.02;
            const x = Math.max(-2, Math.min(2, o)) * step + drag, tilt = Math.max(-1, Math.min(1, o)) * 14;
            const style = { "--bg-c": t.bg, "--fg": t.fg, "--ac": t.ac, "--on": t.on, "--chip": t.chip, "--on-chip": t.oc,
              transform: `perspective(1100px) translate(-50%,-50%) translateX(${x}px) scale(${o === 0 ? 1 : 0.9}) rotateY(${tilt}deg)`,
              opacity: o === 0 ? 1 : a === 1 ? 0.55 : 0, zIndex: o === 0 ? 3 : 2, pointerEvents: a <= 1 ? "auto" : "none" } as React.CSSProperties;
            return (
              <article key={p.slug} ref={k === 0 ? first : undefined} className={`fp-card ${t.light ? "light" : ""}`} style={style} aria-label={p.title} aria-hidden={o !== 0}
                onClick={() => { if (st.current.moved > 6) return; if (o === 0) router.push(`/projects/${p.slug}`); else if (a === 1) go(i + o); }}>
                <div className="fp-orbit" />
                <div className="fp-nav"><span className="fp-logo"><i />{p.title.split(" (")[0].split(" & ")[0]}</span><span className="fp-links">{NAV.map((x) => <span key={x}>{x}</span>)}</span><span className="fp-pill">Case study</span></div>
                {[0, 1, 2].map((c) => <div key={c} className={`fp-chip fp-c${c + 1}`}><em>{p.stack[c] ?? p.stack[0]}</em><b /><b /></div>)}
                <div className="fp-hero">
                  <span className="fp-badge">{p.status.split(" · ")[0]}</span>
                  <h3>{p.tag}<br /><em>{p.title.split(" (")[0]}</em><br />case study</h3>
                  <p>{p.summary}</p>
                  <div className="fp-btns"><Link href={`/projects/${p.slug}`} tabIndex={o === 0 ? 0 : -1} className="p" onClick={(e) => e.stopPropagation()}>Read case study</Link><span className="s">{p.stack.slice(0, 2).join(" · ")}</span></div>
                </div>
                <div className="fp-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9" /></svg></div>
              </article>
            );
          })}
        </div>
        <button className="fp-arrow fp-prev" aria-label="Previous project" onClick={() => go(i - 1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
        <button className="fp-arrow fp-next" aria-label="Next project" onClick={() => go(i + 1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
      </div>
      <div className="fp-dots">{PROJECTS.map((p, k) => <button key={p.slug} className={`fp-dot ${k === i ? "on" : ""}`} aria-label={`Go to ${p.title}`} onClick={() => go(k)} />)}</div>
      <ul className="sr-only">{PROJECTS.map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.title} case study</Link></li>)}</ul>

      <div className="fp-std">
        <h3>Engineering Standards</h3>
        <p>Every project is built with rigorous attention to speed, structure and reliability.</p>
        <div className="fp-grid">
          <div className="fp-cell"><strong>100%</strong><span>Mobile Responsive</span></div>
          <div className="fp-cell"><strong><svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z" /></svg>Ultra</strong><span>Fast Performance</span></div>
          <div className="fp-cell"><strong>Clean</strong><span>Maintainable Code</span></div>
        </div>
      </div>
    </section>
  );
}
