import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import JsonLd from "@/components/json-ld";
import { PROJECTS, getProject } from "@/lib/projects";
import { SITE, EMAIL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return PROJECTS.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug); if (!p) return {};
  const title = `${p.title} Case Study`;
  const description = `${p.summary} ${p.contribution} Case study by Muhammad Bilal, Full Stack Engineer.`;
  return { title, description, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title, description, url: `${SITE}/projects/${p.slug}`, type: "article" } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug); if (!p) notFound();
  const i = PROJECTS.indexOf(p); const next = PROJECTS[(i + 1) % PROJECTS.length]; const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const url = `${SITE}/projects/${p.slug}`;
  const h = "mb-3 text-xs font-semibold uppercase tracking-widest";
  return (
    <main id="main" className="min-h-screen bg-white text-[#0a0a0a]">
      <JsonLd data={{ "@graph": [
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE }, { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/#projects` }, { "@type": "ListItem", position: 3, name: p.title, item: url }] },
        { "@type": p.live ? ["SoftwareApplication", "SoftwareSourceCode"] : ["CreativeWork", "SoftwareSourceCode"], "@id": `${url}#project`, name: p.title, description: p.summary, url, keywords: p.stack.join(", "), programmingLanguage: p.stack.filter((t) => /^(Python|JavaScript|TypeScript|HTML|CSS)/i.test(t)).concat(p.stack.some((t) => /react|next/i.test(t)) ? ["JavaScript"] : []).filter((v, i, a) => a.indexOf(v) === i), ...(p.source ? { codeRepository: p.source } : {}), ...(p.live ? { applicationCategory: "BusinessApplication", operatingSystem: "Web", sameAs: p.live } : {}), author: { "@id": `${SITE}/#person` }, creator: { "@id": `${SITE}/#person` } },
      ] }} />

      <section className="relative overflow-hidden px-5 pb-14 pt-28 sm:pt-36" style={{ background: `radial-gradient(circle at 10% 0%, ${p.accent}22, transparent 50%), radial-gradient(circle at 95% 100%, ${p.accent2}22, transparent 50%)` }}>
        <div className="mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-neutral-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/#projects" className="hover:underline">Projects</Link> / <span className="text-neutral-800">{p.title}</span></nav>
          <span className="rounded-full px-3 py-1 text-[11px] font-semibold text-white" style={{ background: p.accent }}>Case study {p.n} · {p.tag}</span>
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{p.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg">{p.summary}</p>
          <dl className="mt-10 grid gap-4 rounded-2xl border border-black/[.07] bg-white/80 p-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
            {[["Role", p.role], ["Category", p.category], ...(p.period ? [["Timeline", p.period]] : []), ["Availability", p.note]].map(([k, v]) => (<div key={k}><dt className="text-xs font-semibold uppercase tracking-widest text-neutral-400">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">{p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">Visit {p.title} live site <ArrowUpRight size={15} aria-hidden="true" /></a>}{p.source && <a href={p.source} target="_blank" rel="me noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm font-medium hover:bg-neutral-50">View {p.title} source code on GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>}</div>
        </div>
      </section>

      <article className="mx-auto grid max-w-5xl gap-14 px-5 py-14 sm:py-20">
        <section aria-labelledby="c1"><h2 id="c1" className={h} style={{ color: p.accent }}>Problem</h2><p className="max-w-3xl text-base leading-relaxed text-neutral-700 sm:text-lg">{p.problem}</p></section>
        <section aria-labelledby="c2"><h2 id="c2" className={h} style={{ color: p.accent }}>Engineering contribution</h2><p className="max-w-3xl text-base leading-relaxed text-neutral-700 sm:text-lg">{p.contribution}</p></section>
        <section aria-labelledby="c3"><h2 id="c3" className={h} style={{ color: p.accent }}>Key functionality</h2>
          <ul className="grid gap-3 sm:grid-cols-2">{p.modules.map((m) => (<li key={m} className="flex gap-3 rounded-xl border border-black/[.07] bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-700"><CheckCircle2 size={18} className="mt-0.5 shrink-0" style={{ color: p.accent }} aria-hidden="true" />{m}</li>))}</ul></section>
        <section aria-labelledby="c5"><h2 id="c5" className={h} style={{ color: p.accent }}>Architecture &amp; stack</h2>
          <dl className="mb-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{p.blueprint.map((b) => (<div key={b.k} className="rounded-xl border border-black/[.07] bg-neutral-50 p-4"><dt className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">{b.k}</dt><dd className="mt-1 text-sm font-medium">{b.v}</dd></div>))}</dl>
          {p.flow && <ol className="mb-3 grid gap-3 md:grid-cols-3">{p.flow.map((w) => (<li key={w.t} className="rounded-2xl p-5 text-white" style={{ background: `linear-gradient(135deg, ${p.accent}, ${p.accent2})` }}><h3 className="font-semibold">{w.t}</h3><p className="mt-2 text-sm leading-relaxed text-white/90">{w.d}</p></li>))}</ol>}
          <ul className="flex flex-wrap gap-2">{p.stack.map((t) => <li key={t} className="rounded-lg border border-black/[.08] bg-white px-3.5 py-1.5 text-sm font-medium">{t}</li>)}</ul></section>
        {p.decisions.length > 0 && <section aria-labelledby="c4"><h2 id="c4" className={h} style={{ color: p.accent }}>Key engineering decisions</h2>
          <div className="grid gap-4 md:grid-cols-2">{p.decisions.map((d) => (<div key={d.t} className="rounded-2xl border border-black/[.07] p-5"><h3 className="font-semibold">{d.t}</h3><p className="mt-2 text-sm leading-relaxed text-neutral-600">{d.d}</p></div>))}</div></section>}
        <section aria-labelledby="c6"><h2 id="c6" className={h} style={{ color: p.accent }}>Outcome</h2><p className="max-w-3xl rounded-2xl border border-black/[.07] bg-neutral-50 p-5 text-base font-medium leading-relaxed sm:text-lg">{p.outcome}</p></section>
      </article>

      <section className="border-t border-black/[.06] bg-neutral-950 px-5 py-14 text-center text-white">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Need a platform with similar architecture or functionality?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-400">Tell me about your idea and I will reply within 24 hours.</p>
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Project inquiry after reading ${p.title}`)}`} className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-neutral-200">Build something like {p.title}</a>
      </section>

      <nav aria-label="More case studies" className="mx-auto grid max-w-5xl gap-3 px-5 py-8 sm:grid-cols-2">
        <Link href={`/projects/${prev.slug}`} className="group flex items-center gap-3 rounded-xl border border-black/[.07] p-4 hover:bg-neutral-50"><ArrowLeft size={16} aria-hidden="true" /><span><span className="block text-[11px] uppercase tracking-widest text-neutral-400">Previous</span><span className="font-semibold">{prev.title}</span></span></Link>
        <Link href={`/projects/${next.slug}`} className="group flex items-center justify-end gap-3 rounded-xl border border-black/[.07] p-4 text-right hover:bg-neutral-50"><span><span className="block text-[11px] uppercase tracking-widest text-neutral-400">Next</span><span className="font-semibold">{next.title}</span></span><ArrowRight size={16} aria-hidden="true" /></Link>
      </nav>
    </main>
  );
}
