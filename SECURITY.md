# Security Verification Report

Scope: Next.js 15 (App Router) portfolio on Vercel. Verified against a **production build** (`next build` + `next start`) in Chromium, plus HTTP-level tests with `curl`.

## 1. What is protected, and where

| Area | Implementation | File |
|---|---|---|
| Security headers | HSTS (2y, preload), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP | `next.config.ts` |
| CSP (per-request nonce) | `script-src 'self' 'nonce-…' 'strict-dynamic'`, `frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` | `middleware.ts` |
| Contact endpoint | POST only, Zod validation, HTML stripping, CR/LF stripped, honeypot, min fill time, body cap (8 KB), 8 s provider timeout, generic errors | `app/api/contact/route.ts`, `lib/contact-schema.ts` |
| Rate limiting | 5 submissions / IP / 10 min on `/api/*` (Upstash sliding window; in-memory fallback) | `middleware.ts`, `lib/rate-limit.ts` |
| Request hygiene | 405 (method), 413 (size), 403 (cross-origin POST), 415 (type), 400 (bad path/payload), 429 (rate) | `middleware.ts` |
| Source maps | `productionBrowserSourceMaps: false`; `poweredByHeader: false` | `next.config.ts` |
| JSON-LD injection | `<`, `>`, `&`, U+2028/9 escaped in every inline JSON-LD block | `lib/security.ts` |
| Secrets | `.env*` git-ignored; `.env.example` has placeholders only | `.gitignore`, `.env.example` |
| Bot/spam | Honeypot + timing check; optional Cloudflare Turnstile (set the 2 env vars) | `components/contact-form.tsx` |

### CSP, as served
```
default-src 'self';
script-src 'self' 'nonce-<random>' 'strict-dynamic' https://va.vercel-scripts.com;
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;  font-src 'self' data:;
connect-src 'self' https://va.vercel-scripts.com https://vitals.vercel-insights.com;
frame-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self';
object-src 'none'; manifest-src 'self'; worker-src 'self' blob:; upgrade-insecure-requests
```
Analytics and Speed Insights load from your own origin (`/_vercel/insights/*`, `/_vercel/speed-insights/*`), which `'self'` and `'strict-dynamic'` allow.
Preview deployments additionally allow `https://vercel.live` (feedback toolbar). Turnstile origins are added only when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set.

### Two deliberate trade-offs
1. **`style-src 'unsafe-inline'`**: React/Framer Motion emit inline `style=""` attributes. Scripts remain strict, so this does not permit script injection.
2. **Nonce CSP makes pages server-rendered on every request** (a static page cannot carry a per-request nonce). On Vercel this costs a little TTFB versus pre-rendered HTML. If you prefer the fastest possible static pages, replace the nonce with `'unsafe-inline'` in `script-src` (weaker) and drop `await headers()` from `app/layout.tsx`.

## 2. Test results (production build)

| Test | Result |
|---|---|
| Executable `<script>` tags without nonce | **0** (home and case-study pages) |
| Inline event-handler attributes | **0** |
| App hydrates under CSP (menu, carousel, FAQ, form) | **Pass** (desktop + mobile) |
| CSP violations from app code | **None** |
| Vercel scripts (`/_vercel/insights`, `/speed-insights`) | Requested, **not blocked by CSP** (404 locally only because the app is not on Vercel) |
| `.map` files in build / `sourceMappingURL` in JS | **0 / 0** |
| Secret names or key patterns in client bundles | **0** |
| `GET/PUT /api/contact` | **405** with `Allow: POST` |
| 20 KB body | **413** |
| Cross-origin POST | **403** |
| Wrong content type | **415** |
| Malformed JSON / invalid email / CRLF header injection | **400**, generic message |
| Honeypot filled / submitted in under 3 s | Silent **200**, nothing sent |
| 6th request in 10 min | **429** + `Retry-After` |
| Provider unreachable or unconfigured | **500 / 503**, generic message, no internals |
| `..`, `%2e%2e`, `%00`, `%5c` paths | **400**, or normalized by Next.js to a plain **404** |
| `/.env`, `/.git/config` | **404** |
| Googlebot, GPTBot, ClaudeBot, PerplexityBot, Bingbot UAs on `/` | **200** (never blocked) |
| `robots.txt`, `sitemap.xml`, `llms.txt` | **200** |
| `npm audit --omit=dev` | 1 high (PostCSS inside Next 15, build-time only; see section 4) |

**Not verified here:** Firefox and Safari (only Chromium is available in my environment), and real Google Fonts (blocked in my sandbox, so I used a mock; a mocked font URL was the only CSP hit). Please run the checks in section 5 on your Vercel preview.

## 3. Environment variables (set in Vercel → Settings → Environment Variables)

| Variable | Purpose | Public? |
|---|---|---|
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Delivers the contact form. **Without them the form returns a friendly 503 and the page shows your email.** | No |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Durable rate limiting (Vercel KV / Upstash). Without them the limiter is per-instance memory. | No |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Optional Cloudflare Turnstile | Site key only |
| `NEXT_PUBLIC_GSC_TOKEN` | Search Console verification | Yes (public by nature) |

No server secret uses the `NEXT_PUBLIC_` prefix.

## 4. Dependencies
- `next` 15.5.x is the latest 15 line. `npm audit` reports PostCSS (bundled inside Next) with build-time CSS-parsing advisories; the portfolio processes only its own CSS, so runtime exposure is nil. The fix is Next 16 (breaking: `middleware.ts` becomes `proxy.ts`). Plan that upgrade as a separate task.
- Safe minor update available: `npm update lucide-react`. Majors for `motion`, `typescript` and `@types/node` are optional.
- Re-run `npm audit` before each release.

## 5. How to verify after you deploy

**Headers**
```bash
curl -sI https://muhammaddbilal.vercel.app | grep -iE "strict-transport|x-frame|x-content|referrer|permissions|content-security|cross-origin"
```
Then scan the URL at securityheaders.com (expect A or A+) and paste the CSP into Google's CSP Evaluator.

**Analytics and Speed Insights still work**
1. Vercel Dashboard → project → *Analytics* and *Speed Insights* → Enable (if not already).
2. Open the site in Chrome, DevTools → Console: there must be **no** "Refused to…" CSP messages.
3. DevTools → Network: filter `_vercel`. You should see `script.js` requests with status 200 and later `view`/`vitals` beacons.
4. Click the CV download or an email link, then check *Analytics → Events* for `cv_download` / `email_click` (events can take a few minutes).

**Contact form:** submit once (expect success if env vars are set), then submit 6 times quickly (expect 429).

**Vercel Firewall / Bot Protection (do this in Log mode first)**
1. Project → *Firewall* → add a rule: path `starts with /api/` + rate limit (e.g. 10 requests/min per IP). Set action to **Log**, watch for a few days, then switch to **Deny/Challenge**.
2. Enable *Bot Protection* in **Log** first, then *Challenge*. Vercel treats verified crawlers (Googlebot, Bingbot, GPTBot, ClaudeBot, PerplexityBot) as allowed bots; confirm in the logs that none are challenged.
3. Never add rules covering `/`, `/projects/*`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` or `/llms-full.txt`. In Search Console → URL Inspection, run *Live test* on the home page to confirm Googlebot can fetch it.

**Cross-browser quick check (Chrome, Edge, Firefox, Safari desktop and iOS Safari)**
- Page renders with fonts, no console CSP errors.
- Mobile menu opens and closes, in-page anchors scroll smoothly, the project carousel swipes and the pendulum cards swing and flip.
- Contact form submits; the Full Stack Engineer word forms once and stays formed.
- Features used and their support: CSS container units (`cqw`), `color-mix()`, the `translate` property and `:focus-visible` all need Chrome/Edge 111+, Firefox 113+ or Safari 16.2+. Older browsers fall back to plain styling.
