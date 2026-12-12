"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Cpu, Layers, Monitor } from "lucide-react";

const DeveloperWorkspaceCanvas = dynamic(
  () =>
    import("@/components/three/DeveloperWorkspaceCanvas").then(
      (mod) => mod.DeveloperWorkspaceCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] items-center justify-center rounded-[30px] luxury-glass">
        <span className="text-xs font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.2em] text-[var(--accent-gold-strong)]">
          Loading 3D Developer Workspace...
        </span>
      </div>
    ),
  }
);

export function WorkspaceSection() {
  return (
    <section className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <DeveloperWorkspaceCanvas />

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                icon: Monitor,
                title: "Full-Stack Engineering",
                desc: "Interactive web architecture built with React, Angular, Node.js, and Next.js.",
              },
              {
                icon: Cpu,
                title: "AI & Signal Processing",
                desc: "Machine learning workflows, EEG waveform analysis, and Streamlit telemetry.",
              },
              {
                icon: Layers,
                title: "Interactive 3D Craft",
                desc: "Move your cursor or drag the desk above to inspect the workspace in real time.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-4 backdrop-blur-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c9a96e]/40 bg-[#c9a96e]/12 text-[var(--accent-gold-strong)]">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
