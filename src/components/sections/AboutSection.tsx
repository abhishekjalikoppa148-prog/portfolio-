"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Compass, Code2, Cpu } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-[var(--bg-secondary)]/55"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left: Second Profile Photo in Architectural Arch 3D Frame */}
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-[380px]">
            {/* Decorative gold backdrop offset frame */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 right-6 bottom-6 rounded-t-[180px] rounded-b-[28px] border border-[#c9a96e]/50"
            />
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-t-[180px] rounded-b-[28px] border-2 border-[#c9a96e]/70 bg-[var(--surface-solid)] p-2.5 shadow-[0_28px_60px_-20px_rgba(30,30,34,0.24)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[170px] rounded-b-[20px]">
                <Image
                  src={PERSONAL_INFO.aboutPortrait}
                  alt="Abhishek J. secondary editorial portrait placeholder"
                  fill
                  sizes="(max-width: 768px) 90vw, 360px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Formal Introduction */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-90px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <SectionHeader
            eyebrow="About Me"
            title="Engineering Discipline Meets Intelligent Software"
          />

          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {PERSONAL_INFO.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                icon: Code2,
                label: "Software Development",
                value: "Clean Architecture & Problem Solving",
              },
              {
                icon: Cpu,
                label: "AI & Machine Learning",
                value: "EEG Signal Modeling & Deep Learning",
              },
              {
                icon: Compass,
                label: "Career Objective",
                value: "SWE & AI/ML Internship Opportunities",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl luxury-glass p-4 transition duration-200 hover:-translate-y-1 hover:border-[#c9a96e]"
              >
                <item.icon className="h-5 w-5 text-[var(--accent-gold-strong)]" />
                <p className="mt-2.5 text-xs font-[family-name:var(--font-jetbrains)] uppercase tracking-wider text-[var(--accent-gold-strong)]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
