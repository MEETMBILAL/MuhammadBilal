"use client";

import { useEffect } from "react";
import Link from "next/link";
import { log, serializeError } from "@/lib/log";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { log("error", "client.boundary", "Route error boundary caught an error", { error: serializeError(error) }); }, [error]);
  return (
    <main id="main" className="grid min-h-[70vh] place-items-center bg-white px-6 text-center">
      <div>
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl">This page hit an unexpected error</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-neutral-500">It has been logged. You can try again or head back home.</p>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={reset} className="rounded-full bg-[#0a0a0a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4F6BFF]">Try again</button>
          <Link href="/" className="rounded-full border border-black/10 px-5 py-2.5 text-sm font-semibold text-[#0a0a0a] hover:bg-neutral-50">Back to home</Link>
        </div>
      </div>
    </main>
  );
}
