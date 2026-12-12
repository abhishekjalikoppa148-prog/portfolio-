"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const [activeId, setActiveId] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2.5 px-4 sm:px-6" : "py-4 px-4 sm:px-8"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
          scrolled
            ? "luxury-glass shadow-[0_14px_40px_-14px_rgba(30,30,34,0.18)]"
            : "bg-[var(--surface)]/55 backdrop-blur-md border border-[var(--border-subtle)]"
        }`}
      >
        {/* Brand mark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a96e]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#c9a96e]/60 bg-gradient-to-br from-[#e7d1a1]/40 to-[#b8924a]/20 font-[family-name:var(--font-cormorant)] text-base font-bold tracking-wider text-[var(--accent-gold-strong)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            AJ
          </span>
          <span className="font-[family-name:var(--font-cormorant)] text-xl font-semibold tracking-[0.12em] text-[var(--text-primary)]">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-all duration-200 hover:-translate-y-0.5 ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#c9a96e]/50 bg-gradient-to-r from-[#e7d1a1]/30 to-[#c9a96e]/15"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
          >
            {theme === "light" ? (
              <Moon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
            ) : (
              <Sun className="h-4 w-4 text-[#e7d1a1]" />
            )}
          </button>

          <a
            href={PERSONAL_INFO.resumePath}
            download="Abhishek_J_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b8924a] via-[#d4af37] to-[#c9a96e] px-4 py-2 text-xs font-semibold tracking-wide text-[#1e1e22] shadow-[0_10px_24px_-10px_rgba(184,146,74,0.6)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl rounded-3xl p-4 luxury-glass lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={handleLinkClick}
                      className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "border border-[#c9a96e]/50 bg-[#c9a96e]/15 text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <a
              href={PERSONAL_INFO.resumePath}
              download="Abhishek_J_Resume.pdf"
              onClick={handleLinkClick}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#b8924a] to-[#d4af37] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#1e1e22]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
