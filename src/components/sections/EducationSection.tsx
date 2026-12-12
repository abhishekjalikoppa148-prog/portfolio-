"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="Structured undergraduate engineering study grounded in core computer science principles and practical implementation."
        />

        <div className="relative mt-12 pl-6 sm:pl-10">
          {/* Champagne Gold Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 sm:left-4 w-[2px] bg-gradient-to-b from-[#d4af37] via-[#c9a96e]/60 to-transparent"
          />

          {EDUCATION.map((item) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl luxury-glass gold-shimmer-border p-6 sm:p-9"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[35px] top-9 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#d4af37] bg-[var(--bg-primary)] shadow-[0_0_16px_rgba(212,175,55,0.55)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#c9a96e]" />
              </span>

              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#c9a96e]/45 bg-[#c9a96e]/12 text-[var(--accent-gold-strong)]">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                      {item.degree}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                      <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-gold-strong)]" />
                      <span>{item.institution}.</span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a96e]/50 bg-gradient-to-r from-[#e7d1a1]/25 to-[#c9a96e]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--accent-gold-strong)]">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{item.status}.</span>
                </span>
              </div>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {item.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 p-4 text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a96e]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
