"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, Info } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

function ProjectCard3D({
  project,
  onRequestDetails,
}: {
  project: ProjectItem;
  onRequestDetails: (projectTitle: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 7,
      ry: (x - 0.5) * 8,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: "1400px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="group relative flex h-full flex-col overflow-hidden rounded-[30px] luxury-glass gold-shimmer-border p-5 sm:p-7 transition-shadow duration-300 hover:shadow-[var(--shadow-gold)]"
      >
        {/* Project Preview Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#c9a96e]/35 bg-[var(--bg-secondary)]">
          <Image
            src={project.previewImage}
            alt={project.previewAlt}
            fill
            sizes="(max-width: 1024px) 95vw, 580px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        {/* Title & Description */}
        <div className="mt-6 flex-1">
          <div className="mb-3 inline-flex items-center rounded-full border border-[#c9a96e]/45 bg-[var(--bg-secondary)]/85 px-3.5 py-1 text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-wider text-[var(--accent-gold-strong)]">
            {project.category}
          </div>
          <h3 className="font-[family-name:var(--font-cormorant)] text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            {project.description}
          </p>

          {/* Technologies Used */}
          <div className="mt-5">
            <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
              Technologies Used
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#c9a96e]/35 bg-[var(--bg-secondary)]/85 px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-5">
            <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
              Key Features
            </p>
            <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#c9a96e]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#c9a96e]/60 bg-[var(--surface)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
            >
              <GitHubIcon className="h-4 w-4 text-[var(--accent-gold-strong)]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
            </a>
          )}

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#b8924a] via-[#d4af37] to-[#c9a96e] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#1e1e22] shadow-[0_12px_24px_-10px_rgba(184,146,74,0.65)] transition hover:-translate-y-0.5 hover:brightness-105"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
            </a>
          )}

          {!project.githubUrl && !project.liveDemoUrl && (
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Info className="h-4 w-4 shrink-0 text-[var(--accent-gold-strong)]" />
                <span>{project.statusNote}</span>
              </span>
              <button
                type="button"
                onClick={() => onRequestDetails(project.shortTitle)}
                className="inline-flex items-center gap-2 rounded-full border border-[#c9a96e]/60 bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:-translate-y-0.5 hover:border-[#c9a96e]"
              >
                <span>Request Walkthrough</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-gold-strong)]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({
  onRequestProjectInfo,
}: {
  onRequestProjectInfo: (projectTitle: string) => void;
}) {
  const [activeTech, setActiveTech] = useState<string>("All");

  const techFilters = useMemo(() => {
    const unique = new Set<string>();
    PROJECTS.forEach((p) => p.technologies.forEach((t) => unique.add(t)));
    return ["All", ...Array.from(unique)];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTech === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.technologies.includes(activeTech));
  }, [activeTech]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Featured Work"
            title="Selected Engineering Projects"
            subtitle="Applied machine learning and responsive frontend systems engineered with clarity, purpose, and attention to detail."
          />

          {/* Technology Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by technology"
            className="flex flex-wrap gap-2"
          >
            {techFilters.map((tech) => (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveTech(tech)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  activeTech === tech
                    ? "bg-gradient-to-r from-[#b8924a] to-[#d4af37] text-[#1e1e22] shadow-sm"
                    : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#c9a96e] hover:text-[var(--text-primary)]"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              onRequestDetails={onRequestProjectInfo}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
