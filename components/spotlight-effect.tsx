"use client";
import { useEffect } from "react";
export default function SpotlightEffect() {
  useEffect(() => {
    if (!matchMedia("(hover:hover)").matches) return;
    const mv = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".spot"); if (!el) return;
      const r = el.getBoundingClientRect(); el.style.setProperty("--mx", `${e.clientX - r.left}px`); el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", mv, { passive: true });
    return () => document.removeEventListener("pointermove", mv);
  }, []);
  return null;
}
