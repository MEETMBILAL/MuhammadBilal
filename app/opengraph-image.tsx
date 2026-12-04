import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Muhammad Bilal | Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ height: "100%", width: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "linear-gradient(135deg,#0a0a0a 0%,#101436 100%)", padding: "64px 80px", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#8b8fa8", fontSize: 20, letterSpacing: 3 }}>
          <span>MUHAMMAD BILAL</span>
          <span style={{ color: "#6B82FF" }}>BAHAWALPUR, PK · REMOTE WORLDWIDE</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 96, fontWeight: 800, color: "#ffffff", letterSpacing: -3, lineHeight: 1 }}>Muhammad Bilal</div>
          <div style={{ fontSize: 40, fontWeight: 600, color: "#6B82FF" }}>Full Stack Developer</div>
          <div style={{ fontSize: 26, color: "#a3a7c2", lineHeight: 1.4, maxWidth: 900 }}>React, Next.js and Python/Django. Production SaaS platforms, AI estimation engines and client web applications.</div>
        </div>
        <div style={{ display: "flex", gap: 14, color: "#ffffff", fontSize: 22 }}>
          {["React", "Next.js", "TypeScript", "Python", "Django"].map((t) => (<span key={t} style={{ padding: "8px 18px", border: "1px solid #2b3070", borderRadius: 999 }}>{t}</span>))}
        </div>
      </div>
    ),
    { ...size }
  );
}
