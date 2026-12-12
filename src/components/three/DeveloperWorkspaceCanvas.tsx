"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { WebGLGuard } from "@/components/three/WebGLGuard";

export type CameraPreset = "overview" | "laptop" | "neural";

const PRESETS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [3.8, 2.55, 4.4], target: [0, 0.25, 0] },
  laptop: { pos: [0.4, 1.55, 2.7], target: [0, 0.55, -0.35] },
  neural: { pos: [2.45, 1.65, 2.3], target: [1.35, 0.65, -0.25] },
};

function createScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Luxury dark slate screen background
    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, "#19181b");
    grad.addColorStop(1, "#26231d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    // Top bar
    ctx.fillStyle = "rgba(201, 169, 110, 0.16)";
    ctx.fillRect(18, 16, 476, 26);
    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    ctx.arc(34, 29, 4, 0, Math.PI * 2);
    ctx.arc(48, 29, 4, 0, Math.PI * 2);
    ctx.arc(62, 29, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e7d1a1";
    ctx.font = "bold 12px monospace";
    ctx.fillText("ABHISHEK J. · AI & FULL-STACK WORKSPACE", 84, 33);

    // Code lines on left
    const lineWidths = [150, 120, 178, 95, 160, 130, 145, 110];
    lineWidths.forEach((w, idx) => {
      ctx.fillStyle = idx % 3 === 0 ? "#c9a96e" : "rgba(245, 240, 230, 0.68)";
      ctx.fillRect(28, 66 + idx * 24, w, 8);
    });

    // EEG / Neural sine curve on right panel
    ctx.strokeStyle = "rgba(201, 169, 110, 0.3)";
    ctx.strokeRect(245, 58, 240, 224);

    ctx.strokeStyle = "#e7d1a1";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x <= 216; x += 4) {
      const y =
        165 +
        Math.sin(x * 0.08) * 28 +
        Math.cos(x * 0.21) * 14;
      if (x === 0) ctx.moveTo(257 + x, y);
      else ctx.lineTo(257 + x, y);
    }
    ctx.stroke();

    ctx.fillStyle = "#c9a96e";
    ctx.font = "11px monospace";
    ctx.fillText("NEUROMITRA · ML PIPELINE ACTIVE", 260, 264);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function CameraRig({ preset }: { preset: CameraPreset }) {
  const { camera } = useThree();
  const targetVec = useRef(new THREE.Vector3(...PRESETS.overview.pos));

  useFrame(({ pointer }, delta) => {
    const p = PRESETS[preset];
    targetVec.current.set(
      p.pos[0] + pointer.x * 0.25,
      p.pos[1] + pointer.y * 0.14,
      p.pos[2]
    );
    camera.position.lerp(targetVec.current, Math.min(1, delta * 3.2));
  });

  return null;
}

function DeskScene({ preset }: { preset: CameraPreset }) {
  const deskGroupRef = useRef<THREE.Group>(null);
  const neuralRef = useRef<THREE.Mesh>(null);
  const screenTex = useMemo(() => createScreenTexture(), []);

  const keyPositions = useMemo(() => {
    const keys: Array<{ x: number; z: number; accent: boolean }> = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 11; c++) {
        const isAccent = (r === 0 && c === 0) || (r === 2 && c === 10);
        keys.push({
          x: -0.58 + c * 0.116,
          z: 0.22 + r * 0.105,
          accent: isAccent,
        });
      }
    }
    return keys;
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    if (deskGroupRef.current) {
      deskGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        deskGroupRef.current.rotation.y,
        pointer.x * 0.12 + Math.sin(t * 0.35) * 0.04,
        0.05
      );
    }
    if (neuralRef.current) {
      neuralRef.current.rotation.y = t * 0.65;
      neuralRef.current.rotation.x = t * 0.35;
    }
  });

  return (
    <>
      <CameraRig preset={preset} />
      <ambientLight intensity={0.95} color="#fff9ee" />
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.9}
        color="#fff4db"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3.5, 2.5, 2]} intensity={1.2} color="#e7d1a1" />
      <pointLight position={[2.2, 1.4, -1.5]} intensity={1.4} color="#d4af37" />

      <Float speed={1.3} rotationIntensity={0.05} floatIntensity={0.18}>
        <group ref={deskGroupRef} position={[0, -0.1, 0]}>
          {/* Floating Architectural Desk Surface */}
          <RoundedBox args={[4.1, 0.12, 2.3]} radius={0.05} smoothness={4} castShadow receiveShadow>
            <meshStandardMaterial color="#f2ece0" roughness={0.35} metalness={0.08} />
          </RoundedBox>
          {/* Champagne Gold Edge Trim */}
          <RoundedBox args={[4.14, 0.035, 2.34]} radius={0.015} position={[0, -0.045, 0]}>
            <meshStandardMaterial color="#c9a96e" metalness={0.86} roughness={0.22} />
          </RoundedBox>

          {/* Warm Beige Desk Mat */}
          <RoundedBox args={[2.3, 0.018, 1.35]} radius={0.02} position={[-0.08, 0.068, 0.15]} receiveShadow>
            <meshStandardMaterial color="#dfd4c0" roughness={0.8} metalness={0.04} />
          </RoundedBox>

          {/* Unibody Laptop Base */}
          <group position={[-0.1, 0.1, -0.38]}>
            <RoundedBox args={[1.45, 0.04, 0.96]} radius={0.018} castShadow>
              <meshStandardMaterial color="#e5ded0" metalness={0.62} roughness={0.26} />
            </RoundedBox>
            {/* Gold hinge accent */}
            <mesh position={[0, 0.025, -0.45]}>
              <boxGeometry args={[1.15, 0.018, 0.04]} />
              <meshStandardMaterial color="#c9a96e" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Laptop Lid & Glowing Screen */}
            <group position={[0, 0.02, -0.47]} rotation={[-0.36, 0, 0]}>
              <RoundedBox args={[1.45, 0.94, 0.03]} radius={0.018} position={[0, 0.47, 0]} castShadow>
                <meshStandardMaterial color="#d8cfb9" metalness={0.72} roughness={0.24} />
              </RoundedBox>
              <mesh position={[0, 0.47, 0.017]}>
                <planeGeometry args={[1.34, 0.83]} />
                <meshBasicMaterial map={screenTex} />
              </mesh>
            </group>
          </group>

          {/* Mechanical Keyboard */}
          <group position={[-0.1, 0.095, 0.06]}>
            <RoundedBox args={[1.42, 0.042, 0.54]} radius={0.018} position={[0, 0, 0.36]} castShadow>
              <meshStandardMaterial color="#27262a" metalness={0.35} roughness={0.45} />
            </RoundedBox>
            {keyPositions.map((k, idx) => (
              <mesh key={idx} position={[k.x, 0.028, k.z]} castShadow>
                <boxGeometry args={[0.092, 0.022, 0.082]} />
                <meshStandardMaterial
                  color={k.accent ? "#d4af37" : "#f7f4ec"}
                  metalness={k.accent ? 0.85 : 0.08}
                  roughness={k.accent ? 0.22 : 0.45}
                />
              </mesh>
            ))}
          </group>

          {/* Stacked Engineering & AI Books (Left) */}
          <group position={[-1.46, 0.06, -0.22]} rotation={[0, 0.14, 0]}>
            <RoundedBox args={[0.72, 0.11, 0.96]} radius={0.015} position={[0, 0.055, 0]} castShadow>
              <meshStandardMaterial color="#2b2a2f" roughness={0.65} />
            </RoundedBox>
            <RoundedBox args={[0.66, 0.095, 0.88]} radius={0.015} position={[0.02, 0.158, 0.01]} rotation={[0, -0.08, 0]} castShadow>
              <meshStandardMaterial color="#cbb999" roughness={0.55} />
            </RoundedBox>
            <mesh position={[0.02, 0.158, 0.45]} rotation={[0, -0.08, 0]}>
              <boxGeometry args={[0.56, 0.02, 0.012]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.18} />
            </mesh>
            <RoundedBox args={[0.62, 0.08, 0.84]} radius={0.015} position={[-0.01, 0.245, -0.01]} rotation={[0, 0.06, 0]} castShadow>
              <meshStandardMaterial color="#faf7f0" roughness={0.5} />
            </RoundedBox>
          </group>

          {/* Ceramic & Gold Mug (Right Front) */}
          <group position={[1.38, 0.06, 0.48]}>
            <mesh position={[0, 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.125, 0.28, 32]} />
              <meshStandardMaterial color="#faf8f3" roughness={0.22} metalness={0.08} />
            </mesh>
            <mesh position={[0, 0.275, 0]}>
              <torusGeometry args={[0.135, 0.012, 12, 32]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.18} />
            </mesh>
            <mesh position={[0.15, 0.14, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.075, 0.016, 12, 24, Math.PI]} />
              <meshStandardMaterial color="#faf8f3" roughness={0.25} />
            </mesh>
          </group>

          {/* Sleek Gold Stylus Pen */}
          <mesh position={[0.88, 0.09, 0.44]} rotation={[Math.PI / 2, 0, 0.35]} castShadow>
            <cylinderGeometry args={[0.018, 0.014, 0.62, 16]} />
            <meshStandardMaterial color="#c9a96e" metalness={0.88} roughness={0.2} />
          </mesh>

          {/* Floating AI/ML Neural Core Sculpture (Right Rear) */}
          <group position={[1.35, 0.56, -0.25]}>
            {/* Pedestal base */}
            <mesh position={[0, -0.47, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.28, 0.05, 32]} />
              <meshStandardMaterial color="#252428" metalness={0.45} roughness={0.35} />
            </mesh>
            <Float speed={2.4} floatIntensity={0.25} rotationIntensity={0.3}>
              <mesh ref={neuralRef} castShadow>
                <icosahedronGeometry args={[0.24, 0]} />
                <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.14} />
              </mesh>
              <mesh rotation={[0.8, 0.4, 0]}>
                <torusGeometry args={[0.38, 0.012, 16, 64]} />
                <meshStandardMaterial color="#e7d1a1" metalness={0.88} roughness={0.2} />
              </mesh>
            </Float>
          </group>
        </group>
      </Float>

      <ContactShadows
        position={[0, -0.42, 0]}
        opacity={0.32}
        scale={7}
        blur={2.4}
        far={3}
        color="#6a5429"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.2}
        target={PRESETS[preset].target}
      />
    </>
  );
}

export function DeveloperWorkspaceCanvas() {
  const [preset, setPreset] = useState<CameraPreset>("overview");

  return (
    <div className="relative overflow-hidden rounded-[30px] luxury-glass gold-shimmer-border">
      {/* Top interactive bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#c9a96e] shadow-[0_0_10px_#c9a96e]" />
          <span className="text-xs font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
            Interactive 3D Developer Workspace · Drag to Orbit
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "overview", label: "Desk Overview" },
              { id: "laptop", label: "Code Display" },
              { id: "neural", label: "AI Neural Core" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreset(item.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                preset === item.id
                  ? "bg-gradient-to-r from-[#b8924a] to-[#d4af37] text-[#1e1e22] shadow-sm"
                  : "border border-[var(--border-subtle)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[#c9a96e] hover:text-[var(--text-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative h-[380px] sm:h-[450px] lg:h-[500px] w-full bg-[radial-gradient(circle_at_50%_40%,rgba(231,209,161,0.22),transparent_72%)]">
        <WebGLGuard
          fallback={
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <div className="rounded-2xl border border-[#c9a96e]/40 bg-[var(--surface)] px-6 py-5">
                <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold">
                  3D Developer Desk Preview
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Hardware-accelerated WebGL is unavailable in this browser context.
                </p>
              </div>
            </div>
          }
        >
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: PRESETS.overview.pos, fov: 38 }}
          >
            <DeskScene preset={preset} />
          </Canvas>
        </WebGLGuard>
      </div>
    </div>
  );
}
