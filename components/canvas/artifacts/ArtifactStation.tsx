"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { scrollTelemetry, setFocusedSlug } from "@/lib/scroll";
import { audioEngine } from "@/lib/audio";
import { disposeObject3D } from "@/lib/dispose";
import type { ProjectItem } from "@/types/portfolio";

interface ArtifactStationProps {
  project: ProjectItem;
  children: React.ReactNode;
}

export function ArtifactStation({ project, children }: ArtifactStationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reticleRef = useRef<THREE.LineSegments>(null);
  const reticleMatRef = useRef<THREE.LineBasicMaterial>(null);
  const hoverTargetRef = useRef(0);
  const hoverValueRef = useRef(0);
  const isHoveredRef = useRef(false);

  const artifact = project.artifact;
  const worldPos = artifact?.worldPosition ?? [0, 0, 0];

  const reticleGeometry = useMemo(() => {
    const r = 1.65;
    const pts: number[] = [];
    const segs = 64;
    for (let i = 0; i < segs; i++) {
      if (i % 2 === 0) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 0.7) / segs) * Math.PI * 2;
        pts.push(
          Math.cos(a0) * r,
          Math.sin(a0) * r,
          0,
          Math.cos(a1) * r,
          Math.sin(a1) * r,
          0
        );
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return geo;
  }, []);

  const paletteRef = useRef({
    frostColor: new THREE.Color("#1d4ed8"),
    darkColor: new THREE.Color("#7dd3fc"),
  });

  useEffect(() => {
    const group = groupRef.current;
    return () => {
      disposeObject3D(group);
      document.body.style.cursor = "";
    };
  }, []);

  useFrame((state, delta) => {
    const focused = scrollTelemetry.focusedSlug === project.slug;
    const anchor = artifact?.scrollAnchor ?? 0.5;
    const distanceOnSpline = Math.abs(scrollTelemetry.progress - anchor);
    const inCorridorWindow = focused || distanceOnSpline <= 0.155;

    const target = focused ? 1.0 : isHoveredRef.current ? 0.85 : 0.0;
    hoverTargetRef.current = target;
    hoverValueRef.current = THREE.MathUtils.damp(
      hoverValueRef.current,
      target,
      6.0,
      delta
    );

    if (groupRef.current) {
      groupRef.current.visible = inCorridorWindow;
      if (inCorridorWindow) {
        const proximity = focused
          ? 1.0
          : THREE.MathUtils.clamp(1.0 - Math.max(0, distanceOnSpline - 0.10) / 0.055, 0.01, 1.0);
        const scale = proximity * (1.0 + hoverValueRef.current * 0.07);
        groupRef.current.scale.setScalar(scale);
        groupRef.current.position.y =
          worldPos[1] + Math.sin(state.clock.elapsedTime * 0.8 + worldPos[2]) * 0.08;
      }
    }

    if (reticleRef.current) {
      reticleRef.current.rotation.z +=
        delta * (0.08 + hoverValueRef.current * 0.25);
    }
    if (reticleMatRef.current) {
      const { frostColor, darkColor } = paletteRef.current;
      reticleMatRef.current.color.lerpColors(
        frostColor,
        darkColor,
        scrollTelemetry.themeMix
      );
      reticleMatRef.current.opacity = THREE.MathUtils.lerp(
        0.18,
        0.58,
        hoverValueRef.current
      );
    }
  });

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    isHoveredRef.current = true;
    scrollTelemetry.hoveredSlug = project.slug;
    document.body.style.cursor = "pointer";
    audioEngine.playHoverTick();
  };

  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    isHoveredRef.current = false;
    if (scrollTelemetry.hoveredSlug === project.slug) {
      scrollTelemetry.hoveredSlug = null;
    }
    document.body.style.cursor = "";
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    audioEngine.playClickConfirm();
    setFocusedSlug(project.slug);
  };

  return (
    <group ref={groupRef} position={[worldPos[0], worldPos[1], worldPos[2]]}>
      {/* Precision orbital calibration reticle */}
      <lineSegments
        ref={reticleRef}
        geometry={reticleGeometry}
        rotation={[0.25, -0.2, 0]}
      >
        <lineBasicMaterial
          ref={reticleMatRef}
          color="#1d4ed8"
          transparent
          opacity={0.25}
        />
      </lineSegments>

      {/* Interactive bounding hitbox for reliable pointer picking */}
      <mesh
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
        visible={false}
      >
        <sphereGeometry args={[1.65, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {children}
    </group>
  );
}
