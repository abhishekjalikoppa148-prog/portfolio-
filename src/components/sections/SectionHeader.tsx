import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      <div
        className={`inline-flex items-center gap-2.5 rounded-full border border-[#c9a96e]/40 bg-[var(--surface)] px-4 py-1.5 text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.2em] text-[var(--accent-gold-strong)] ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#c9a96e]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
