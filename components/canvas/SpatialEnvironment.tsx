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
  const gridMatRef = useRef<THREE.LineBasicMaterial>(null);

  const paletteRef = useRef({
    frostAmbient: new THREE.Color("#eef2f6"),
    darkAmbient: new THREE.Color("#18222e"),
    frostRim: new THREE.Color("#2563eb"),
    darkRim: new THREE.Color("#7dd3fc"),
    gridColorLight: new THREE.Color("#697585"),
    gridColorDark: new THREE.Color("#4d6278"),
  });

  const gridGeometry = useMemo(() => {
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
    return geometry;
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    return () => {
      disposeObject3D(group);
    };
  }, []);

  useFrame(() => {
    const mix = scrollTelemetry.themeMix;
    const {
      frostAmbient,
      darkAmbient,
      frostRim,
      darkRim,
      gridColorLight,
      gridColorDark,
    } = paletteRef.current;
    if (ambientRef.current) {
      ambientRef.current.color.lerpColors(frostAmbient, darkAmbient, mix);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerpColors(frostRim, darkRim, mix);
    }
    if (gridMatRef.current) {
      gridMatRef.current.color.lerpColors(gridColorLight, gridColorDark, mix);
      gridMatRef.current.opacity = THREE.MathUtils.lerp(0.11, 0.16, mix);
    }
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
      <lineSegments geometry={gridGeometry}>
        <lineBasicMaterial
          ref={gridMatRef}
          color="#697585"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
