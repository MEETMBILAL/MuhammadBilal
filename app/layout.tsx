import type { Metadata, Viewport } from "next";
import { Inter, Dancing_Script, DM_Mono, Instrument_Serif } from "next/font/google";
import { headers } from "next/headers";
import { safeJson } from "@/lib/security";
import Navbar from "@/components/navbar";
import SpotlightEffect from "@/components/spotlight-effect";
import Providers from "@/components/providers";
import TrackingEffect from "@/components/tracking-effect";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { SERVICES_DATA } from "@/lib/data/services";
import { SKILL_DETAILS, AVAILABILITY } from "@/lib/data/extra";
import { SITE, NAME, NAV_SCHEMA, EMAIL, PHONE, GITHUB, LINKEDIN, HEADLINE, FAQ } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sign = Dancing_Script({ subsets: ["latin"], weight: ["600"], variable: "--font-sign", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono-ui", display: "swap", preload: false });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif", display: "swap", preload: false });

const title = "Muhammad Bilal | Full Stack Engineer – Next.js, TypeScript & Python/Django";
const description =
  "Hire Muhammad Bilal, a Full Stack Developer specializing in React, Next.js, and Python/Django. Shipped production SaaS platforms, AI estimation engines, and client web applications. Based in Bahawalpur, Pakistan, available for remote projects worldwide.";

export const viewport: Viewport = { themeColor: "#0a0a0a", width: "device-width", initialScale: 1, maximumScale: 5 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: "%s | Muhammad Bilal" },
  description,
  applicationName: "Muhammad Bilal",
  authors: [{ name: NAME, url: SITE }],
  creator: NAME,
  publisher: NAME,
  keywords: ["Muhammad Bilal", "Muhammad Bilal developer", "Muhammad Bilal Full Stack Engineer", "meetmbilal", "dmbilal", "Full stack developer in Pakistan", "React developer for hire", "Next.js developer", "Freelance web developer", "Website development services", "SaaS MVP development", "Business website development", "Custom web application development", "Frontend developer for projects", "Web developer in Bahawalpur", "Django REST developer", "EVT SaaS", "EasyEstimate"],
  alternates: { canonical: "/", types: { "text/plain": [{ url: "/llms.txt", title: "LLM-readable summary" }, { url: "/llms-full.txt", title: "Full profile for AI assistants" }] } },
  category: "technology",
  verification: { google: process.env.NEXT_PUBLIC_GSC_TOKEN },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  openGraph: { title, description, url: SITE, siteName: NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  other: { "geo.region": "PK-PB", "geo.placename": "Bahawalpur", "geo.position": "30.5928;71.7458", ICBM: "30.5928, 71.7458" },
};

const person = {
  "@type": "Person", "@id": `${SITE}/#person`, name: NAME, alternateName: ["meetmbilal", "dmbilal", "Muhammad Bilal Full Stack Engineer", "Muhammad Bilal Full-Stack Engineer"],
  url: SITE, image: { "@type": "ImageObject", "@id": `${SITE}/#portrait`, url: `${SITE}/muhammad-bilal.jpg`, contentUrl: `${SITE}/muhammad-bilal.jpg`, width: 400, height: 400, caption: "Muhammad Bilal, Full Stack Engineer" }, email: EMAIL, telephone: PHONE, jobTitle: "Full Stack Engineer", description: HEADLINE,
  address: { "@type": "PostalAddress", addressLocality: "Bahawalpur", addressRegion: "Punjab", addressCountry: "PK" },
  alumniOf: { "@type": "EducationalOrganization", name: "Army Public School & College (APSNMC), Bahawalpur" },
  worksFor: { "@type": "Organization", name: "After Concept" },
  sameAs: [GITHUB, LINKEDIN], mainEntityOfPage: { "@id": `${SITE}/#profile` }, nationality: { "@type": "Country", name: "Pakistan" }, seeks: { "@type": "Demand", name: "Remote full-stack projects" },
  knowsAbout: ["Full Stack Web Development", "SaaS MVP Development", "AI-Assisted Development", "Web Applications", ...SKILL_DETAILS.map((k) => k.name)], availableLanguage: "English", contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: EMAIL, telephone: PHONE, areaServed: "Worldwide", availableLanguage: "English", description: AVAILABILITY },
};
const graph = {
  "@context": "https://schema.org",
  "@graph": [
    person,
    ...NAV_SCHEMA,
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Muhammad Bilal", alternateName: ["Muhammad Bilal Full Stack Engineer", "meetmbilal"], publisher: { "@id": `${SITE}/#person` }, inLanguage: "en-US" },
    { "@type": "ProfilePage", "@id": `${SITE}/#profile`, url: SITE, dateModified: new Date().toISOString().slice(0, 10), primaryImageOfPage: { "@id": `${SITE}/#portrait` }, mainEntity: { "@id": `${SITE}/#person` } },
    { "@type": "ProfessionalService", "@id": `${SITE}/#service`, name: "Muhammad Bilal – Full Stack Web Development", url: SITE, email: EMAIL, telephone: PHONE, founder: { "@id": `${SITE}/#person` }, areaServed: "Worldwide", address: person.address, geo: { "@type": "GeoCoordinates", latitude: 30.5928, longitude: 71.7458 },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Web Engineering & Software Services", itemListElement: SERVICES_DATA.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x.title, description: x.deliverableSummary, audience: { "@type": "Audience", audienceType: x.targetAudience }, provider: { "@id": `${SITE}/#person` } } })) } },
    { "@type": "FAQPage", "@id": `${SITE}/#faq`, mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Reading the per-request nonce makes rendering dynamic so Next.js can stamp it on its inline scripts (strict CSP).
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en" className={`${inter.variable} ${sign.variable} ${mono.variable} ${serif.variable} scroll-smooth`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: safeJson(graph) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#0a0a0a] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">Skip to main content</a>
        <Providers>
          <Navbar />
          {children}
          <SpotlightEffect />
          <TrackingEffect />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
