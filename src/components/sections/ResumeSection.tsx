"use client";

import { motion } from "framer-motion";
import { Download, FileText, Printer } from "lucide-react";
import {
  EDUCATION,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function ResumeSection() {
  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Curriculum Vitae"
            title="One-Page ATS Resume"
            subtitle="Clean, recruiter-ready summary formatted with verified academic and project credentials."
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
            >
              <Printer className="h-4 w-4 text-[var(--accent-gold-strong)]" />
              <span>Print View</span>
            </button>

            <a
              href={PERSONAL_INFO.resumePath}
              download="Abhishek_J_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b8924a] via-[#d4af37] to-[#c9a96e] px-6 py-3 text-xs sm:text-sm font-semibold text-[#1e1e22] shadow-[0_14px_30px_-12px_rgba(184,146,74,0.65)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        {/* Interactive ATS-Friendly One-Page Resume Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mt-10 overflow-hidden rounded-[28px] border border-[#c9a96e]/45 bg-[#fdfbf7] text-[#1e1e22] shadow-[0_28px_70px_-24px_rgba(30,30,34,0.2)]"
        >
          {/* Champagne top ribbon */}
          <div className="h-2 w-full bg-gradient-to-r from-[#9f7c38] via-[#d4af37] to-[#e7d1a1]" />

          <div className="p-6 sm:p-10 lg:p-12">
            {/* Resume Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#e5dac6] pb-6 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-bold tracking-wide text-[#1e1e22]">
                  {PERSONAL_INFO.fullNameUpper}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#9f7c38]">
                  {PERSONAL_INFO.role} · {PERSONAL_INFO.tagline}
                </p>
              </div>
              <div className="space-y-1 text-xs text-[#56534d] sm:text-right">
                <p>{PERSONAL_INFO.email}</p>
                <p>github.com/abhishekjalikoppa148-prog</p>
                <p>linkedin.com/in/abhishek-j-4b33b3311/</p>
              </div>
            </div>

            {/* Career Objective */}
            <div className="mt-6">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#9f7c38]">
                <FileText className="h-3.5 w-3.5" />
                <span>Career Objective</span>
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#2b2b30]">
                3rd-year B.E. Computer Science and Engineering student at Bapuji Institute of Engineering and Technology (BIET), Davangere, passionate about software engineering, artificial intelligence, and machine learning. Seeking Software Development Intern and AI/ML Intern opportunities to build dependable software and grow toward Software Developer, AI/ML Engineer, and Full-Stack Developer roles.
              </p>
            </div>

            {/* Education */}
            <div className="mt-6 border-t border-[#ece2d0] pt-5">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9f7c38]">
                Education
              </h4>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1e1e22]">
                      {edu.degree}
                    </p>
                    <p className="text-xs text-[#56534d]">{edu.institution}</p>
                  </div>
                  <span className="text-xs font-semibold text-[#9f7c38]">
                    {edu.status}
                  </span>
                </div>
              ))}
            </div>

            {/* Technical Skills */}
            <div className="mt-6 border-t border-[#ece2d0] pt-5">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9f7c38]">
                Technical Skills
              </h4>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <p key={cat.id} className="text-xs leading-relaxed text-[#2b2b30]">
                    <span className="font-bold text-[#1e1e22]">{cat.title}: </span>
                    {cat.skills.map((s) => s.name).join(", ")}
                  </p>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div className="mt-6 border-t border-[#ece2d0] pt-5">
              <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9f7c38]">
                Projects
              </h4>
              <div className="mt-3 space-y-4">
                {PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    className="rounded-xl border border-[#e7dcc7] bg-[#f7f3ea] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-[#1e1e22]">
                        {proj.title}
                      </p>
                      <span className="text-[11px] font-semibold text-[#9f7c38]">
                        {proj.technologies.join(" · ")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#3a3834]">
                      {proj.description}
                    </p>
                    <p className="mt-1 text-[11px] text-[#56534d]">
                      <span className="font-semibold">Highlights: </span>
                      {proj.features.join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
