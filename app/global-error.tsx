"use client";

import { useEffect } from "react";
import { log, serializeError } from "@/lib/log";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { log("error", "client.global", "Root layout crashed", { error: serializeError(error) }); }, [error]);
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#fff", color: "#0a0a0a" }}>
        <main id="main" style={{ minHeight: "100vh", display: "grid", placeItems: "center", textAlign: "center", padding: 24 }}>
          <div>
            <h1 style={{ fontSize: 28, margin: 0 }}>Muhammad Bilal: something went wrong</h1>
            <p style={{ color: "#6b7280" }}>The error has been logged. Please reload the page.</p>
            <button type="button" onClick={reset} style={{ marginTop: 16, padding: "10px 20px", borderRadius: 999, border: 0, background: "#0a0a0a", color: "#fff", fontWeight: 600, cursor: "pointer" }}>Reload</button>
          </div>
        </main>
      </body>
    </html>
  );
}
