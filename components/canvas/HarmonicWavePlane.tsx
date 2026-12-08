"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createHarmonicWaveUniforms,
  harmonicWaveFragment,
  harmonicWaveVertex,
} from "@/shaders/harmonicWave";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";
import type { DeviceTierConfig } from "@/types/portfolio";

interface HarmonicWavePlaneProps {
  tierConfig: DeviceTierConfig;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  ratios: readonly [number, number, number, number];
  pulseSignal: number;
}

function WaveQuad({
  pointerRef,
  ratios,
  pulseSignal,
}: Omit<HarmonicWavePlaneProps, "tierConfig">) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const pulseValueRef = useRef(0);
  const lastSignalRef = useRef(pulseSignal);

  const geometry = useMemo(() => new THREE.PlaneGeometry(2, 2), []);
  const shaderArgs = useMemo(
    () => ({
      uniforms: createHarmonicWaveUniforms(),
      vertexShader: harmonicWaveVertex,
      fragmentShader: harmonicWaveFragment,
      depthTest: false,
      depthWrite: false,
    }),
    []
  );

  useEffect(() => {
    const mesh = meshRef.current;
    return () => {
      disposeObject3D(mesh);
    };
  }, []);

  useFrame((state, delta) => {
    if (pulseSignal !== lastSignalRef.current) {
      lastSignalRef.current = pulseSignal;
      pulseValueRef.current = 1.0;
    }

    pulseValueRef.current = THREE.MathUtils.damp(
      pulseValueRef.current,
      0,
      2.6,
      delta
    );

    const mat = materialRef.current;
    if (!mat) return;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uThemeMix.value = scrollTelemetry.themeMix;
    (mat.uniforms.uPointer.value as THREE.Vector2).set(
      pointerRef.current.x,
      pointerRef.current.y
    );
    (mat.uniforms.uFreqs.value as THREE.Vector4).set(
      ratios[0],
      ratios[1],
      ratios[2],
      ratios[3]
    );
    mat.uniforms.uPulse.value = pulseValueRef.current;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial ref={materialRef} args={[shaderArgs]} />
    </mesh>
  );
}

function FallbackHarmonicCanvas({
  pointerRef,
  ratios,
  pulseSignal,
}: Omit<HarmonicWavePlaneProps, "tierConfig">) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 640;
    const height = canvas.clientHeight || 260;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isDark = document.documentElement.dataset.theme === "dark";
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = isDark ? "#0d1117" : "#d3d9e0";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = isDark ? "#7dd3fc" : "#1d4ed8";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 4) {
      const nx = (x / width) * Math.PI * 2;
      const y =
        height / 2 +
        (Math.sin(nx * ratios[0] * 2 + pointerRef.current.x * 2) * 0.4 +
          Math.sin(nx * ratios[1] * 2) * 0.3 +
          Math.sin(nx * ratios[2] * 2) * 0.2) *
          (height * 0.28);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, [pointerRef, ratios, pulseSignal]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Harmonic interference wave display"
      className="h-full w-full"
    />
  );
}

export function HarmonicWavePlane({
  tierConfig,
  pointerRef,
  ratios,
  pulseSignal,
}: HarmonicWavePlaneProps) {
  if (!tierConfig.enableWebGL) {
    return (
      <FallbackHarmonicCanvas
        pointerRef={pointerRef}
        ratios={ratios}
        pulseSignal={pulseSignal}
      />
    );
  }

  return (
    <Canvas
      dpr={tierConfig.dpr}
      orthographic
      camera={{ position: [0, 0, 1], zoom: 1, left: -1, right: 1, top: 1, bottom: -1 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
      className="h-full w-full"
    >
      <WaveQuad
        pointerRef={pointerRef}
        ratios={ratios}
        pulseSignal={pulseSignal}
      />
    </Canvas>
  );
}
