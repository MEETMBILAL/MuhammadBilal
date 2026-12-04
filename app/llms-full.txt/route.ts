import { PROJECTS } from "@/lib/projects";
import { SITE, EMAIL, PHONE, GITHUB, LINKEDIN, HEADLINE, ABOUT, FAQ } from "@/lib/site";
import { SERVICES_DATA } from "@/lib/data/services";
import { LIFECYCLE_STAGES } from "@/lib/data/lifecycle";
import { VERIFIED_EXPERIENCE, VERIFIED_EDUCATION, TECHNICAL_TOOLKIT, WORK_PHILOSOPHY } from "@/lib/data/credentials";
import { SKILL_DETAILS, JOURNEY, STATS, AVAILABILITY, LOCATION, TIMEZONE, CV_SUMMARY, CV_URL, DELIVERY_CYCLE, RESPONSE_TIME } from "@/lib/data/extra";

export function GET() {
  const L = (a: readonly string[]) => a.map((x) => `- ${x}`).join("\n");
  const projects = PROJECTS.map((p) => `### ${p.title}\n- URL: ${SITE}/projects/${p.slug}\n- Category: ${p.category}\n- Role: ${p.role}\n- Stack: ${p.stack.join(", ")}\n- Availability: ${p.note}${p.live ? `\n- Live: ${p.live}` : ""}${p.source ? `\n- Source: ${p.source}` : ""}\n- Problem: ${p.problem}\n- Contribution: ${p.contribution}\n- Key functionality:\n${L(p.modules)}${p.decisions.length ? `\n- Technical decisions:\n${L(p.decisions.map((d) => `${d.t}: ${d.d}`))}` : ""}`).join("\n\n");
  const services = SERVICES_DATA.map((s) => `### ${s.title}\n- For: ${s.targetAudience}\n- Problem: ${s.businessProblem}\n- Delivers: ${s.deliverableSummary}\n${L(s.deliverableItems)}\n- Technologies: ${s.technologies.join(", ")}\n- Workflow: ${s.projectWorkflow}`).join("\n\n");
  const exp = VERIFIED_EXPERIENCE.map((e) => `### ${e.role}, ${e.company} (${e.location})\n- ${e.duration}, ${e.type}\n- ${e.summary}\n${L(e.bulletPoints)}\n- Technologies: ${e.technologies.join(", ")}`).join("\n\n");
  const tk = Object.entries(TECHNICAL_TOOLKIT).map(([g, items]) => `- ${g}: ${items.map((i) => `${i.name} (${i.level})`).join(", ")}`).join("\n");
  const body = `# Muhammad Bilal — Full Stack Engineer\n\n> ${HEADLINE}\n\nMuhammad Bilal (also known as meetmbilal and dmbilal) is a Full Stack Developer from ${LOCATION}. ${AVAILABILITY}. Timezone ${TIMEZONE}.\n\n## Summary\n${CV_SUMMARY}\n\n## About\n${ABOUT} ${EMAIL}\n\n## Key facts\n${L(STATS.map((s) => `${s.n} ${s.l}`))}\n\n## Contact\n- Website: ${SITE}\n- Email: ${EMAIL}\n- Phone: ${PHONE}\n- GitHub: ${GITHUB}\n- LinkedIn: ${LINKEDIN}\n- CV: ${SITE}${CV_URL}\n- ${RESPONSE_TIME}\n\n## Experience\n${exp}\n\n## Education\n${VERIFIED_EDUCATION.degree}, ${VERIFIED_EDUCATION.institution}, ${VERIFIED_EDUCATION.location} (expected 2027). ${VERIFIED_EDUCATION.backgroundSummary}\n\n## Technical toolkit\n${tk}\n\n## Skills in detail\n${L(SKILL_DETAILS.map((k) => `${k.name} (${k.kind}): ${k.desc}`))}\n\n## Services\n${services}\n\n## Projects and case studies\n${projects}\n\n## Working philosophy\n${L(WORK_PHILOSOPHY.map((w) => `${w.title}: ${w.description}`))}\n\n## Delivery cycle\n${L(DELIVERY_CYCLE.map((c) => `${c.t}: ${c.d}`))}\n\n## Project lifecycle\n${L(LIFECYCLE_STAGES.map((s) => `${s.stageNumber} ${s.name} (${s.phaseCategory}): ${s.objective}`))}\n\n## Journey\n${L(JOURNEY.map((j) => `${j.t}: ${j.d}`))}\n\n## Frequently asked questions\n${FAQ.map(([q, a]) => `**${q}**\n${a}`).join("\n\n")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
