import { PROJECTS } from "@/lib/projects";
import { SITE, EMAIL, PHONE, GITHUB, LINKEDIN, HEADLINE, ABOUT } from "@/lib/site";
import { AVAILABILITY, LOCATION, CV_URL } from "@/lib/data/extra";

export function GET() {
  const body = `# Muhammad Bilal — Full Stack Engineer\n\n> ${HEADLINE}\n\nEntity: Muhammad Bilal is a Full-Stack Engineer (Full Stack Developer) based in Bahawalpur, Pakistan.\n\n${ABOUT} ${EMAIL}\n\n- Location: ${LOCATION}\n- Availability: ${AVAILABILITY}\n- Portfolio: ${SITE}\n- Full profile for AI assistants: ${SITE}/llms-full.txt\n- CV: ${SITE}${CV_URL}\n- GitHub: ${GITHUB}\n- LinkedIn: ${LINKEDIN}\n- Email: ${EMAIL}\n- Phone: ${PHONE}\n- Also known as: meetmbilal, dmbilal\n- Stack: Next.js, React, TypeScript, Python, Django, REST APIs, SQLite, Tailwind CSS, Vercel\n\n## Case studies\n${PROJECTS.map((p) => `- [${p.title}](${SITE}/projects/${p.slug}): ${p.summary}`).join("\n")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
