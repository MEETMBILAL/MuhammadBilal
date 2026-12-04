"use client";

const EMAIL = "dmbilaldev@gmail.com";
const PORTFOLIO_URL = "/";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
];

/* Inline SVGs for brand icons not present in lucide-react */
function GitHubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-white/[.08] bg-[#0a0a0a] py-8">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        {/* Top row */}
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Name / logo */}
          <a
            href={PORTFOLIO_URL}
            className="text-sm font-semibold text-white transition-opacity duration-200 hover:opacity-70"
            aria-label="Muhammad Bilal — portfolio home"
          >
            Muhammad Bilal
          </a>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-5" role="list">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-500 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/MEETMBILAL"
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[.08] text-neutral-500 transition-colors duration-200 hover:border-white/20 hover:text-white"
            >
              <GitHubIcon size={14} />
            </a>
            <a
              href="https://linkedin.com/in/meetmbilal"
              target="_blank"
              rel="me noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[.08] text-neutral-500 transition-colors duration-200 hover:border-white/20 hover:text-white"
            >
              <LinkedInIcon size={14} />
            </a>
          </div>
        </div>

        <address className="mt-5 text-xs not-italic text-neutral-500">Muhammad Bilal · Full Stack Developer · Bahawalpur, PK [30.5928° N, 71.7458° E] · Remote worldwide · <a href="/Muhammad_Bilal_CV.pdf" download className="hover:text-white">Download CV</a> · <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a> · <a href="tel:+923093146450" className="hover:text-white">+92 309 3146450</a></address>

        {/* Divider */}
        <div className="my-6 h-px bg-white/[.06]" aria-hidden="true" />

        {/* Bottom row */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-600">
            &copy; {year} Muhammad Bilal. All rights reserved.
          </p>
          <a
            href={`mailto:${EMAIL}`}
            className="text-xs text-neutral-600 transition-colors duration-200 hover:text-neutral-400"
          >
            {EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}
