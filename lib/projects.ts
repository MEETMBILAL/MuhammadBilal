import { PROJECTS_DATA } from "@/lib/data/old-projects";

export type Project = {
  slug: string; n: string; title: string; tag: string; summary: string; category: string; role: string; period?: string;
  stack: string[]; status: string; note: string; live?: string; source?: string; accent: string; accent2: string;
  problem: string; contribution: string; modules: string[]; decisions: { t: string; d: string }[];
  blueprint: { k: string; v: string }[]; outcome: string; flow?: { t: string; d: string }[];
};

const GITHUB = "https://github.com/meetmbilal";
const OUTCOMES: Record<string, string> = {
 "evt-saas": "A live production SaaS that covers estimation, quote generation, invoicing and client management in one workflow.",
 "after-concept": "98+ Lighthouse performance index and 100% strict TypeScript, live in production at afterconcept.io.",
 "bookshelf-online": "Sub-second first contentful paint on mobile connections, with rich JSON-LD for search indexing.",
 "tavro": "Mobile-first responsive layouts verified across breakpoints, with the full source available on GitHub.",
 "comixhub": "Mobile-first responsive layouts verified across breakpoints, with the full source available on GitHub.",
 "streetsole-eduhub": "Mobile-first responsive layouts verified across breakpoints, with the full source available on GitHub."
};
const META: Record<string, { slug: string; tag: string; summary: string; role: string; status: string; accent: string; accent2: string; period?: string; live?: string; blueprint: { k: string; v: string }[] }> = {
  "evt-saas": { slug: "evt-saas-easyestimate", tag: "Live SaaS", summary: "AI-assisted estimation, quote generation and invoicing platform for construction professionals.", role: "Full Stack Engineer · architecture to deployment", period: "Mar – Sep 2026 · After Concept", status: "Live product", accent: "#4F6BFF", accent2: "#00B67A", blueprint: [{ k: "Backend", v: "Django ORM + AI logic" }, { k: "Database", v: "SQLite normalized schemas" }, { k: "Output", v: "Quote and invoice PDFs" }] },
  "after-concept": { slug: "after-concept-platform", tag: "Agency Platform", summary: "Agency digital infrastructure and showcase site, live and deployed at afterconcept.io.", role: "Frontend Developer · Next.js, TypeScript and Tailwind", status: "Live platform", accent: "#0284c7", accent2: "#4F6BFF", blueprint: [{ k: "Routing", v: "Next.js App Router (SSR)" }, { k: "Design sync", v: "Figma to Tailwind tokens" }, { k: "Type safety", v: "100% strict TypeScript" }, { k: "Lighthouse", v: "98+ performance index" }] },
  "bookshelf-online": { slug: "bookshelf-online", tag: "Storefront", summary: "High-performance e-commerce storefront built with zero frameworks for near-instant rendering.", role: "Frontend Developer · performance and SEO", status: "Live storefront", live: "https://bookshelfonline.vercel.app", accent: "#7C5CFF", accent2: "#4F6BFF", blueprint: [{ k: "DOM rendering", v: "Zero-framework native DOM" }, { k: "Search indexing", v: "Rich JSON-LD schema" }, { k: "Mobile audit", v: "Sub-second FCP load" }] },
  tavro: { slug: "tavro-hospitality", tag: "Hospitality", summary: "Bespoke hospitality and culinary web experience with a mobile-first menu.", role: "Designer and Frontend Developer · independent project", status: "Source on GitHub", accent: "#00B67A", accent2: "#0284c7", blueprint: [{ k: "Layout", v: "CSS Grid and Flexbox hybrid" }, { k: "Responsiveness", v: "Verified mobile-first" }, { k: "Codebase", v: "github.com/meetmbilal" }] },
  comixhub: { slug: "comixhub-platform", tag: "Media Reader", summary: "Interactive digital media reader and showcase with a responsive catalog grid.", role: "Frontend Developer · independent project", status: "Source on GitHub", accent: "#38bdf8", accent2: "#7C5CFF", blueprint: [{ k: "Controls", v: "Event delegation" }, { k: "Responsiveness", v: "Verified mobile-first" }, { k: "Codebase", v: "github.com/meetmbilal" }] },
  "streetsole-eduhub": { slug: "streetsole-eduhub", tag: "Frontend Systems", summary: "Responsive frontend systems: a sneaker storefront (StreetSole) and a college portal (EduHub).", role: "Frontend Developer · independent projects", status: "Source on GitHub", accent: "#0284c7", accent2: "#00B67A", blueprint: [{ k: "Styling", v: "Tailwind vs Bootstrap evaluation" }, { k: "Responsiveness", v: "Verified mobile-first" }, { k: "Codebase", v: "github.com/meetmbilal" }] },
};

const base: Project[] = PROJECTS_DATA.map((p) => {
  const m = META[p.id];
  return {
    slug: m.slug, n: p.projectNumber, title: p.name, tag: m.tag, summary: m.summary, category: p.category, role: m.role, period: m.period,
    stack: p.technologies, status: m.status, note: p.availabilityNote, live: m.live ?? p.liveUrl, source: p.sourceUrl, accent: m.accent, accent2: m.accent2,
    problem: p.problem, contribution: p.contribution, modules: p.keyFunctionality,
    decisions: p.technicalDecisions.map((d) => ({ t: d.decision, d: d.rationale })), blueprint: m.blueprint, outcome: OUTCOMES[p.id],
    flow: p.id === "evt-saas" ? [
      { t: "1. Parameter input", d: "React form sends a REST request to /api/estimate as a JSON payload." },
      { t: "2. Django engine and logic", d: "ORM and AI-assisted logic compute the estimate, then write a normalized record to SQLite schemas." },
      { t: "3. Invoicing and document dispatch", d: "Quotes and itemized invoices are generated as PDF output." },
    ] : undefined,
  };
});

// LandDesign comes from the CV and the earlier portfolio (not in the later data file).
const landDesign: Project = {
  slug: "land-design-dashboard", n: "02", title: "LandDesign", tag: "Analytics Dashboard",
  summary: "Land development intelligence dashboard tracking projects across Alexandria, Fairfax, Loudoun County and Washington DC.",
  category: "Land Development Intelligence Dashboard", role: "Developer · data visualization and analytics", stack: ["Data Visualization", "Analytics", "Heatmaps", "Data Export"],
  status: "Dashboard", note: "Featured project on the resume; one dashboard covering four cities.",
  accent: "#0284c7", accent2: "#7C5CFF",
  problem: "A portfolio analytics dashboard tracking real estate and land projects across Alexandria, Fairfax, Loudoun County and Washington DC.",
  contribution: "Built a portfolio analytics dashboard that tracks real estate projects across four cities, with cross-city analytics, interactive charts, heatmaps, breakdowns and data export tools.",
  modules: ["Cross-city analytics across Alexandria, Fairfax, Loudoun County and Washington DC", "Interactive charts and breakdowns", "Heatmaps", "Data export tools"],
  decisions: [], outcome: "Four cities tracked in one dashboard with charts, heatmaps and data export.", blueprint: [{ k: "Coverage", v: "4 cities in one dashboard" }, { k: "Views", v: "Charts, heatmaps, breakdowns" }, { k: "Output", v: "Data export" }],
};

export const PROJECTS: Project[] = [base[0], landDesign, ...base.slice(1)].map((p, i) => ({ ...p, n: String(i + 1).padStart(2, "0") }));
export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export { GITHUB as PROJECTS_GITHUB };
