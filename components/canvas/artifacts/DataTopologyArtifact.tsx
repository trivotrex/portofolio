"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createDataTopologyUniforms,
  dataTopologyFragment,
  dataTopologyPointsFragment,
  dataTopologyPointsVertex,
  dataTopologyVertex,
} from "@/shaders/dataTopology";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";
import type { DeviceTierConfig } from "@/types/portfolio";

interface DataTopologyArtifactProps {
  slug: string;
  detail: DeviceTierConfig["geometryDetail"];
}

function updateTopologyUniforms(
  uniforms: Record<string, THREE.IUniform>,
  time: number,
  mix: number,
  hover: number
) {
  uniforms.uTime.value = time;
  uniforms.uThemeMix.value = mix;
  uniforms.uHover.value = hover;
}

export function DataTopologyArtifact({
  slug,
  detail,
}: DataTopologyArtifactProps) {
  const rootRef = useRef<THREE.Group>(null);
  const terrainMatRef = useRef<THREE.ShaderMaterial>(null);
  const pointsMatRef = useRef<THREE.ShaderMaterial>(null);
  const boxMatRef = useRef<THREE.LineBasicMaterial>(null);
  const hoverSmoothRef = useRef(0);

  const terrainShaderArgs = useMemo(
    () => ({
      uniforms: createDataTopologyUniforms(),
      vertexShader: dataTopologyVertex,
      fragmentShader: dataTopologyFragment,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    []
  );

  const pointsShaderArgs = useMemo(
    () => ({
      uniforms: createDataTopologyUniforms(),
      vertexShader: dataTopologyPointsVertex,
      fragmentShader: dataTopologyPointsFragment,
      transparent: true,
      depthWrite: false,
    }),
    []
  );

  const geometries = useMemo(() => {
    const segs = detail === "high" ? 64 : 40;
    const terrainGeo = new THREE.PlaneGeometry(2.6, 2.6, segs, segs);

    const ptsSegs = detail === "high" ? 36 : 24;
    const pointsGeo = new THREE.PlaneGeometry(2.6, 2.6, ptsSegs, ptsSegs);

    // Architectural bounding wire frame around the topology box
    const boxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.75, 2.75, 1.35));

    return { terrainGeo, pointsGeo, boxGeo };
  }, [detail]);

  const paletteRef = useRef({
    frostBox: new THREE.Color("#434c57"),
    darkBox: new THREE.Color("#7dd3fc"),
  });

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      disposeObject3D(root);
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const mix = scrollTelemetry.themeMix;
    const isActive =
      scrollTelemetry.hoveredSlug === slug ||
      scrollTelemetry.focusedSlug === slug;

    hoverSmoothRef.current = THREE.MathUtils.damp(
      hoverSmoothRef.current,
      isActive ? 1 : 0,
      5,
      delta
    );

    if (terrainMatRef.current) {
      updateTopologyUniforms(
        terrainMatRef.current.uniforms,
        t,
        mix,
        hoverSmoothRef.current
      );
    }
    if (pointsMatRef.current) {
      updateTopologyUniforms(
        pointsMatRef.current.uniforms,
        t,
        mix,
        hoverSmoothRef.current
      );
    }

    if (rootRef.current) {
      rootRef.current.rotation.z +=
        delta * (0.11 + hoverSmoothRef.current * 0.14);
      rootRef.current.rotation.x = -1.04 + Math.sin(t * 0.28) * 0.05;
      rootRef.current.rotation.y = 0.18 + Math.cos(t * 0.22) * 0.06;
    }

    if (boxMatRef.current) {
      const { frostBox, darkBox } = paletteRef.current;
      boxMatRef.current.color.lerpColors(frostBox, darkBox, mix);
      boxMatRef.current.opacity = THREE.MathUtils.lerp(0.22, 0.34, mix);
    }
  });

  return (
    <group ref={rootRef} rotation={[-1.04, 0.18, 0.35]}>
      <mesh geometry={geometries.terrainGeo}>
        <shaderMaterial ref={terrainMatRef} args={[terrainShaderArgs]} />
      </mesh>
      <points geometry={geometries.pointsGeo}>
        <shaderMaterial ref={pointsMatRef} args={[pointsShaderArgs]} />
      </points>
      <lineSegments position={[0, 0, 0.38]} geometry={geometries.boxGeo}>
        <lineBasicMaterial
          ref={boxMatRef}
          color="#434c57"
          transparent
          opacity={0.25}
        />
      </lineSegments>
    </group>
  );
}
