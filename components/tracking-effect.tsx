"use client";
import { useEffect } from "react";
import { track } from "@vercel/analytics";

/** One delegated listener sends Vercel Web Analytics custom events for high-intent actions. */
export default function TrackingEffect() {
  useEffect(() => {
    const where = (el: Element) => el.closest("section[id]")?.id ?? (location.pathname.startsWith("/projects") ? "case-study" : "page");
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a"); if (!a) return;
      const href = a.getAttribute("href") ?? ""; const loc = where(a);
      if (/\.pdf($|\?)/i.test(href)) track("cv_download", { location: loc });
      else if (href.startsWith("mailto:")) track("email_click", { location: loc });
      else if (href.startsWith("tel:")) track("phone_click", { location: loc });
      else if (/github\.com/i.test(href)) track("github_click", { location: loc, target: href });
      else if (/linkedin\.com/i.test(href)) track("linkedin_click", { location: loc });
      else if (href.startsWith("/projects/")) track("case_study_open", { project: href.split("/")[2], location: loc });
      else if (/^https?:/i.test(href) && !href.includes(location.host)) track("live_demo_click", { target: href, location: loc });
    };
    const copy = () => { if (/dmbilaldev@gmail\.com/i.test(String(document.getSelection()))) track("email_copy"); };
    document.addEventListener("click", click, { passive: true });
    document.addEventListener("copy", copy);
    return () => { document.removeEventListener("click", click); document.removeEventListener("copy", copy); };
  }, []);
  return null;
}
