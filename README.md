# Muhammad Bilal | Full Stack Engineer Portfolio

Personal portfolio and case-study site of **Muhammad Bilal**, a Full Stack Engineer (Next.js, TypeScript, Python/Django) based in Bahawalpur, Pakistan.

**Live site:** https://muhammaddbilal.vercel.app

## What is inside

- **Home page sections:** hero, about, services, featured projects carousel, expertise, experience and journey, "Full Stack Engineer" particle word, working philosophy (pendulum cards), delivery lifecycle, FAQ and contact.
- **Case studies:** one page per project at `/projects/<slug>` (problem, contribution, key functionality, architecture and stack, engineering decisions, outcome).
- **Contact form:** validated, spam-protected and rate-limited API route at `/api/contact`.
- **Search and AI visibility:** server-rendered content, JSON-LD (`Person`, `WebSite`, `ProfilePage`, `ProfessionalService`, `FAQPage`, project schemas), `sitemap.xml`, `robots.txt`, `/llms.txt`, `/llms-full.txt`, `ai.txt`, generated Open Graph image and favicons.
- **Telemetry:** Vercel Web Analytics, Speed Insights, OpenTelemetry instrumentation and structured error logging.
- **Accessibility:** skip link, landmarks, one `h1` per page, visible focus rings, reduced-motion support.

## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion (`motion/react`), canvas particles, CSS 3D |
| Validation and security | Zod, Upstash Ratelimit (optional), nonce-based CSP in `middleware.ts` |
| Hosting | Vercel |

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values you need
npm run dev                  # http://localhost:3000
```

Production check:

```bash
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` for local work and add the same names in **Vercel → Settings → Environment Variables**. Never commit real values; `.env*` files are git-ignored.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Delivers contact-form messages (without them the form shows an "email me directly" message) |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Optional durable rate limiting |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile |
| `NEXT_PUBLIC_GSC_TOKEN` | Google Search Console verification token |

## Project structure

```
app/
  layout.tsx            Root layout, fonts, metadata, JSON-LD, Analytics, Speed Insights
  page.tsx              Home page (section order)
  projects/[slug]/      Case-study pages
  api/contact/          Contact endpoint (POST only)
  robots.ts, sitemap.ts, llms.txt/, llms-full.txt/, opengraph-image.tsx
components/             Page sections, navbar, carousel, contact form, tracking
lib/
  site.ts               Name, links, headline, About text, FAQ
  projects.ts           Project and case-study data
  data/                 Services, experience, toolkit, lifecycle and other profile data
  security.ts, rate-limit.ts, contact-schema.ts, log.ts
middleware.ts           CSP with per-request nonce, path checks, API rate limiting
instrumentation.ts      OpenTelemetry and server error logging
public/                 CV, portrait, ai.txt, humans.txt
SECURITY.md             Security verification report and test checklist
```

## Editing content

- Text, links and FAQ: `lib/site.ts`
- Projects and case studies: `lib/projects.ts` (source data in `lib/data/old-projects.ts`)
- Services, experience, skills, process: `lib/data/`
- To change the domain, update `SITE` in `lib/site.ts`.

## Deployment

1. Push to GitHub.
2. Import the repository in Vercel and deploy (every push to `main` redeploys automatically).
3. Add the environment variables above and redeploy.
4. Enable **Analytics** and **Speed Insights** in the Vercel project tabs.
5. Add the site to Google Search Console and submit `/sitemap.xml`.

See `SECURITY.md` for header, CSP and firewall verification steps.

## Contact

- Email: dmbilaldev@gmail.com
- GitHub: https://github.com/meetmbilal
- LinkedIn: https://linkedin.com/in/meetmbilal

All rights reserved. The source is shared for reference; please contact me before reusing the design or content.
