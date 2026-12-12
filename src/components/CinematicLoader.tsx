"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import { WebGLGuard } from "@/components/three/WebGLGuard";

function GoldParticles({ count = 160 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.6 + ((i * 73) % 100) / 45;
      const theta = ((i * 137.5) * Math.PI) / 180;
      const y = (((i * 41) % 100) / 100 - 0.5) * 2.4;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.22;
    pointsRef.current.rotation.x = Math.sin(t * 0.4) * 0.08;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#d4af37"
        transparent
        opacity={0.85}
        sizeAttenuation
      />
    </points>
  );
}

function GoldOrbitalRing() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.6;
    groupRef.current.rotation.x = Math.sin(t * 0.7) * 0.25 + 0.35;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusGeometry args={[1.18, 0.025, 24, 96]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.88}
          roughness={0.18}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2.4, 0.4, 0]}>
        <torusGeometry args={[0.92, 0.014, 20, 84]} />
        <meshStandardMaterial
          color="#e7d1a1"
          metalness={0.82}
          roughness={0.24}
        />
      </mesh>
    </group>
  );
}

export function CinematicLoader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setProgress(100));
      const t = window.setTimeout(() => setVisible(false), 350);
      return () => {
        cancelAnimationFrame(raf);
        window.clearTimeout(t);
      };
    }

    const duration = 1550;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const pct = Math.max(0, Math.min(100, Math.round((elapsed / duration) * 100)));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 260);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-label="Loading Abhishek J. portfolio"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -18,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#faf9f6] text-[#1e1e22] overflow-hidden"
        >
          {/* Ambient radial champagne glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(212,175,55,0.18),transparent_58%)]"
          />

          {/* 3D Champagne Gold Scene */}
          <div className="relative h-64 w-64 sm:h-72 sm:w-72">
            <WebGLGuard
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-36 w-36 rounded-full border-2 border-[#c9a96e]/60 animate-pulse" />
                </div>
              }
            >
              <Canvas camera={{ position: [0, 0, 3.8], fov: 42 }} dpr={[1, 1.5]}>
                <ambientLight intensity={1.1} />
                <directionalLight position={[3, 4, 3]} intensity={2.2} color="#fff5df" />
                <pointLight position={[-3, -2, 2]} intensity={1.1} color="#d4af37" />
                <GoldOrbitalRing />
                <GoldParticles />
              </Canvas>
            </WebGLGuard>

            {/* Center Monogram */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold tracking-[0.22em] text-[#9f7c38]">
                AJ
              </span>
            </div>
          </div>

          {/* Identity & Animated Progress */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 mt-2 flex w-72 max-w-[82vw] flex-col items-center text-center"
          >
            <p className="font-[family-name:var(--font-cormorant)] text-3xl sm:text-4xl font-semibold tracking-[0.26em] text-[#1e1e22]">
              ABHISHEK J.
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#7c6a46]">
              Computer Science &amp; Engineering
            </p>

            <div className="mt-6 w-full">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#e6dcc8]">
                <div
                  className="h-full bg-gradient-to-r from-[#9f7c38] via-[#d4af37] to-[#e7d1a1] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-[family-name:var(--font-jetbrains)] text-[#7c6a46]">
                <span>INITIALIZING 3D WORKSPACE</span>
                <span>{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="mt-6 rounded-full border border-[#c9a96e]/40 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#7c6a46] transition hover:border-[#9f7c38] hover:text-[#1e1e22]"
            >
              Enter Portfolio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
