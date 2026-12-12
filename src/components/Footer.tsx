import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold tracking-[0.14em] text-[var(--text-primary)]">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {PERSONAL_INFO.role} · {PERSONAL_INFO.tagline}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-xs font-medium tracking-wide text-[var(--text-secondary)] transition hover:text-[var(--accent-gold-strong)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Abhishek J."
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row">
          <p>
            &copy; {year} {PERSONAL_INFO.name} All rights reserved.
          </p>
          <p className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[var(--accent-gold-strong)]">
            Crafted with Next.js · Three.js · React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  );
}
