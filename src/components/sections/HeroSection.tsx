"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, Briefcase, Download, Mail, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { HeroPortrait3D } from "@/components/three/HeroPortrait3D";

interface HeroSectionProps {
  onHireMeClick: () => void;
}

export function HeroSection({ onHireMeClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 champagne-grid-bg"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#c9a96e]/45 bg-[var(--surface)] px-4 py-1.5 text-xs font-[family-name:var(--font-jetbrains)] tracking-[0.16em] text-[var(--accent-gold-strong)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>OPEN TO SOFTWARE &amp; AI/ML INTERNSHIPS</span>
          </div>

          <h1 className="hero-stagger mt-6 font-[family-name:var(--font-cormorant)] text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.04em] text-[var(--text-primary)] leading-[1.03]">
            {PERSONAL_INFO.fullNameUpper}
          </h1>

          <p className="hero-stagger mt-3 text-lg sm:text-xl font-semibold tracking-wide gold-gradient-text">
            {PERSONAL_INFO.role}
          </p>

          <p className="hero-stagger mt-2 font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl italic text-[var(--text-primary)]/90">
            &ldquo;{PERSONAL_INFO.tagline}&rdquo;
          </p>

          <p className="hero-stagger mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Career Focus Pills */}
          <div className="hero-stagger mt-6 flex flex-wrap gap-2">
            {PERSONAL_INFO.careerGoals.map((goal) => (
              <span
                key={goal}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-3.5 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {goal}
              </span>
            ))}
          </div>

          {/* Four Required Hero Buttons */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={PERSONAL_INFO.resumePath}
              download="Abhishek_J_Resume.pdf"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#b8924a] via-[#d4af37] to-[#c9a96e] px-6 py-3.5 text-sm font-semibold text-[#1e1e22] shadow-[0_16px_34px_-12px_rgba(184,146,74,0.7)] transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full border border-[#c9a96e]/60 bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition duration-200 hover:-translate-y-0.5 hover:border-[#c9a96e] hover:shadow-[0_12px_28px_-12px_rgba(201,169,110,0.45)]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 text-[var(--accent-gold-strong)] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/75 px-5 py-3.5 text-sm font-medium text-[var(--text-primary)] transition duration-200 hover:-translate-y-0.5 hover:border-[#c9a96e]"
            >
              <Mail className="h-4 w-4 text-[var(--accent-gold-strong)]" />
              <span>Contact Me</span>
            </a>

            <button
              type="button"
              onClick={onHireMeClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#1e1e22] dark:bg-[#f6f2ea] px-5 py-3.5 text-sm font-semibold text-[#f6f2ea] dark:text-[#1e1e22] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Briefcase className="h-4 w-4 text-[#d4af37] dark:text-[#9f7c38]" />
              <span>Hire Me</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive 3D Framed Portrait */}
        <div className="lg:col-span-5">
          <HeroPortrait3D />
        </div>
      </div>
    </section>
  );
}
