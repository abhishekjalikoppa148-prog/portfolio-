"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  aiml: BrainCircuit,
  tools: Wrench,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories = useMemo(() => {
    if (selectedCategory === "all") return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);
  }, [selectedCategory]);

  const totalSkills = useMemo(
    () => SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0),
    []
  );

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-28 bg-[var(--bg-secondary)]/55"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Technical Arsenal"
            title="Skills & Capabilities"
            subtitle="Organized across core programming languages, full-stack web technologies, databases, AI/ML modeling, and Linux developer tooling."
          />

          {/* Interactive Architecture Summary Badge */}
          <div className="flex items-center gap-4 rounded-2xl luxury-glass px-5 py-3.5 self-start lg:self-auto">
            <div>
              <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
                Stack Overview
              </p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {SKILL_CATEGORIES.length} Domains · {totalSkills} Verified Skills
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-10 flex flex-wrap gap-2.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-[#b8924a] to-[#d4af37] text-[#1e1e22] shadow-sm"
                : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#c9a96e] hover:text-[var(--text-primary)]"
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-[#b8924a] to-[#d4af37] text-[#1e1e22] shadow-sm"
                    : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#c9a96e] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{category.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Skills Visualization Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between rounded-3xl luxury-glass gold-shimmer-border p-6 transition-shadow duration-300 hover:shadow-[var(--shadow-gold)]"
              >
                <div>
                  {/* Floating 3D-feel Icon Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a96e]/50 bg-gradient-to-br from-[#e7d1a1]/35 to-[#b8924a]/15 text-[var(--accent-gold-strong)] shadow-inner transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-3">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/80 px-3 py-1 text-[11px] font-[family-name:var(--font-jetbrains)] text-[var(--accent-gold-strong)]">
                      {category.skills.length} Skills
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {category.subtitle}
                  </p>

                  {/* Skill Rows without invented percentages */}
                  <div className="mt-5 space-y-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-3.5 py-2.5 transition duration-200 hover:border-[#c9a96e]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.14em] text-[var(--accent-gold-strong)]">
                            {skill.focus}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                          {skill.note}
                        </p>
                        {/* Subtle decorative champagne hairline bar */}
                        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-[#c9a96e]/15">
                          <div className="h-full w-full origin-left scale-x-75 bg-gradient-to-r from-[#b8924a] to-[#e7d1a1] transition-transform duration-500 group-hover:scale-x-100" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
