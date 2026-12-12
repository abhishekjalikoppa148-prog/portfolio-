"use client";

import { motion } from "framer-motion";
import { Award, Compass, FolderGit2, Layers } from "lucide-react";
import { CERTIFICATIONS, EXPERIENCE_OVERVIEW } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

const PILLAR_ICONS = [Compass, Layers, FolderGit2];

export function ExperienceSection() {
  return (
    <>
      <section
        id="experience"
        className="relative py-20 sm:py-28 bg-[var(--bg-secondary)]/55"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeader
            eyebrow={EXPERIENCE_OVERVIEW.badge}
            title="Practical Development Experience"
            subtitle={EXPERIENCE_OVERVIEW.summary}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXPERIENCE_OVERVIEW.pillars.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  className="rounded-3xl luxury-glass gold-shimmer-border p-6 sm:p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-gold)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a96e]/45 bg-[#c9a96e]/12 text-[var(--accent-gold-strong)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hidden until verified certification details are supplied */}
      {CERTIFICATIONS.length > 0 && (
        <section id="certifications" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeader
              eyebrow="Verified Credentials"
              title="Certifications"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="rounded-3xl luxury-glass p-6">
                  <Award className="h-5 w-5 text-[var(--accent-gold-strong)]" />
                  <h3 className="mt-3 text-lg font-semibold">{cert.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
