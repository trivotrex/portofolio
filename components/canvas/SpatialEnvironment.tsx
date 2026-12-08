"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";

const CORRIDOR_DEPTH_STOPS = [2.0, -5.5, -12.0, -18.5, -24.8, -32.0] as const;

export function SpatialEnvironment() {
  const groupRef = useRef<THREE.Group>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);

  const frostAmbient = useMemo(() => new THREE.Color("#eef2f6"), []);
  const darkAmbient = useMemo(() => new THREE.Color("#18222e"), []);
  const frostRim = useMemo(() => new THREE.Color("#2563eb"), []);
  const darkRim = useMemo(() => new THREE.Color("#7dd3fc"), []);
  const gridColorLight = useMemo(() => new THREE.Color("#697585"), []);
  const gridColorDark = useMemo(() => new THREE.Color("#4d6278"), []);

  const gridLines = useMemo(() => {
    const positions: number[] = [];
    const halfW = 14;
    const yFloor = -14.5;

    // Longitudinal spatial guide rails along camera spline corridor
    for (let x = -halfW; x <= halfW; x += 3.5) {
      positions.push(x, yFloor, 6, x, yFloor, -42);
    }
    for (let z = 6; z >= -42; z -= 4.2) {
      positions.push(-halfW, yFloor, z, halfW, yFloor, z);
    }

    // Architectural framing cross-planes at key corridor depths
    for (const z of CORRIDOR_DEPTH_STOPS) {
      const yCenter = z * 0.48;
      positions.push(-6.5, yCenter - 3.6, z, 6.5, yCenter - 3.6, z);
      positions.push(-6.5, yCenter + 3.6, z, 6.5, yCenter + 3.6, z);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    const material = new THREE.LineBasicMaterial({
      color: "#697585",
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });

    return { geometry, material };
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    return () => {
      disposeObject3D(group);
    };
  }, []);

  useFrame(() => {
    const mix = scrollTelemetry.themeMix;
    if (ambientRef.current) {
      ambientRef.current.color.lerpColors(frostAmbient, darkAmbient, mix);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerpColors(frostRim, darkRim, mix);
    }
    gridLines.material.color.lerpColors(gridColorLight, gridColorDark, mix);
    gridLines.material.opacity = THREE.MathUtils.lerp(0.11, 0.16, mix);
  });

  return (
    <group ref={groupRef}>
      <ambientLight ref={ambientRef} intensity={0.85} />
      <directionalLight
        ref={keyLightRef}
        position={[6, 8, 6]}
        intensity={1.35}
        color="#ffffff"
      />
      <directionalLight
        ref={rimLightRef}
        position={[-6, -4, -8]}
        intensity={0.95}
      />
      <lineSegments
        geometry={gridLines.geometry}
        material={gridLines.material}
      />
    </group>
  );
}
