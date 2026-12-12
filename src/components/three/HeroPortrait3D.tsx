"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroPortrait3D() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 14,
      rotateY: (x - 0.5) * 16,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[410px] items-center justify-center py-4"
      style={{ perspective: "1200px" }}
    >
      {/* Floating outer champagne aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[44px] bg-[radial-gradient(circle_at_50%_40%,rgba(201,169,110,0.28),transparent_68%)] blur-2xl"
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative w-full rounded-[34px] p-[2px] bg-gradient-to-br from-[#e7d1a1] via-[#b8924a] to-[#f4e7c8] shadow-[0_32px_70px_-20px_rgba(30,30,34,0.28)]"
      >
        <div className="relative overflow-hidden rounded-[32px] bg-[var(--surface-solid)] p-3">
          {/* Dynamic interactive light reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 opacity-75 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(231, 209, 161, 0.24), transparent 55%)`,
            }}
          />

          {/* Gold inner hairline frame */}
          <div className="relative aspect-[6/7] w-full overflow-hidden rounded-[24px] border border-[#c9a96e]/35 bg-[#f4efe5]">
            <Image
              src={PERSONAL_INFO.heroPortrait}
              alt="Abhishek J. profile portrait placeholder"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover"
            />
          </div>

          {/* Floating bottom status plate */}
          <div
            style={{ transform: "translateZ(26px)" }}
            className="mt-3 flex items-center justify-between rounded-2xl border border-[#c9a96e]/25 bg-[var(--bg-secondary)]/85 px-4 py-3 backdrop-blur-md"
          >
            <div>
              <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
                BIET · Davangere
              </p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                B.E. CSE · 3rd Year
              </p>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-[#c9a96e]/40 bg-[var(--surface)] px-3 py-1 text-[11px] font-medium text-[var(--accent-gold-strong)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI &amp; Full-Stack</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
