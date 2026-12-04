import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[70vh] place-items-center bg-white px-6 text-center">
      <div>
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#0a0a0a] sm:text-4xl">This page does not exist</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-neutral-500">The link may be old or mistyped. The portfolio and case studies are one click away.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-[#0a0a0a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#4F6BFF]">Back to home</Link>
      </div>
    </main>
  );
}
