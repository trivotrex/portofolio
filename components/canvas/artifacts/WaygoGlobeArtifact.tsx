"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  createOrbitalArcUniforms,
  orbitalArcFragment,
  orbitalArcVertex,
} from "@/shaders/orbitalArc";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";
import type { DeviceTierConfig } from "@/types/portfolio";

interface WaygoGlobeArtifactProps {
  slug: string;
  detail: DeviceTierConfig["geometryDetail"];
}

// Major urban transit coordinates (lat, lon in degrees)
const TRANSIT_HUBS: readonly (readonly [number, number])[] = [
  [35.6762, 139.6503], // Tokyo
  [51.5072, -0.1276], // London
  [1.3521, 103.8198], // Singapore
  [40.7128, -74.006], // New York
  [-6.2088, 106.8456], // Jakarta
  [47.3769, 8.5417], // Zurich
  [37.5665, 126.978], // Seoul
  [-7.2575, 112.7521], // Surabaya
];

function latLonToVec3(latDeg: number, lonDeg: number, radius: number): THREE.Vector3 {
  const phi = (90 - latDeg) * (Math.PI / 180);
  const theta = (lonDeg + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const ARC_CONNECTIONS: readonly (readonly [number, number])[] = [
  [0, 2],
  [2, 4],
  [4, 7],
  [1, 5],
  [1, 3],
  [0, 6],
  [5, 2],
];

export function WaygoGlobeArtifact({ slug, detail }: WaygoGlobeArtifactProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const wireMatRef = useRef<THREE.LineBasicMaterial>(null);
  const arcMatRefs = useRef<(THREE.ShaderMaterial | null)[]>([]);
  const hubMatRefs = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  const hoverSmoothRef = useRef(0);

  const arcShaderArgsList = useMemo(
    () =>
      ARC_CONNECTIONS.map((_, idx) => ({
        uniforms: createOrbitalArcUniforms(idx * 0.21),
        vertexShader: orbitalArcVertex,
        fragmentShader: orbitalArcFragment,
        transparent: true,
        depthWrite: false,
      })),
    []
  );

  const geometries = useMemo(() => {
    const globeRadius = 1.15;
    const baseSphere = new THREE.IcosahedronGeometry(
      globeRadius,
      detail === "high" ? 2 : 1
    );
    const wireGeo = new THREE.EdgesGeometry(baseSphere, 1);
    baseSphere.dispose();

    const coreGeo = new THREE.SphereGeometry(globeRadius * 0.94, 28, 28);

    // Build great-circle transit arc geometries
    const arcTubeGeos = ARC_CONNECTIONS.map(([aIdx, bIdx]) => {
      const start = latLonToVec3(
        TRANSIT_HUBS[aIdx][0],
        TRANSIT_HUBS[aIdx][1],
        globeRadius
      );
      const end = latLonToVec3(
        TRANSIT_HUBS[bIdx][0],
        TRANSIT_HUBS[bIdx][1],
        globeRadius
      );

      const points: THREE.Vector3[] = [];
      const steps = 28;
      const dist = start.distanceTo(end);
      const peakLift = 0.16 + dist * 0.16;

      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
        const lift = Math.sin(t * Math.PI) * peakLift;
        p.multiplyScalar(globeRadius + lift);
        points.push(p);
      }

      const curve = new THREE.CatmullRomCurve3(points);
      return new THREE.TubeGeometry(curve, 32, 0.014, 6, false);
    });

    // Hub markers
    const hubPositions = TRANSIT_HUBS.map(([lat, lon]) =>
      latLonToVec3(lat, lon, globeRadius + 0.025)
    );
    const hubGeo = new THREE.OctahedronGeometry(0.045, 0);

    return { wireGeo, coreGeo, arcTubeGeos, hubPositions, hubGeo };
  }, [detail]);

  const paletteRef = useRef({
    frostWire: new THREE.Color("#1f2937"),
    darkWire: new THREE.Color("#9cc2e6"),
    frostCore: new THREE.Color("#cfd6df"),
    darkCore: new THREE.Color("#0f1722"),
    frostHub: new THREE.Color("#1d4ed8"),
    darkHub: new THREE.Color("#7dd3fc"),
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

    if (rootRef.current) {
      rootRef.current.rotation.y +=
        delta * (0.16 + hoverSmoothRef.current * 0.14);
      rootRef.current.rotation.x = 0.28 + Math.sin(t * 0.4) * 0.05;
    }

    const { frostWire, darkWire, frostCore, darkCore, frostHub, darkHub } =
      paletteRef.current;

    if (wireMatRef.current) {
      wireMatRef.current.color.lerpColors(frostWire, darkWire, mix);
      wireMatRef.current.opacity = THREE.MathUtils.lerp(0.32, 0.44, mix);
    }
    if (coreMatRef.current) {
      coreMatRef.current.color.lerpColors(frostCore, darkCore, mix);
    }
    for (const hubMat of hubMatRefs.current) {
      if (hubMat) {
        hubMat.color.lerpColors(frostHub, darkHub, mix);
      }
    }
    for (const arcMat of arcMatRefs.current) {
      if (arcMat) {
        arcMat.uniforms.uTime.value = t;
        arcMat.uniforms.uThemeMix.value = mix;
        arcMat.uniforms.uHover.value = hoverSmoothRef.current;
      }
    }
  });

  return (
    <group ref={rootRef}>
      <mesh geometry={geometries.coreGeo}>
        <meshBasicMaterial
          ref={coreMatRef}
          color="#c8d1dc"
          transparent
          opacity={0.26}
          depthWrite={false}
        />
      </mesh>
      <lineSegments geometry={geometries.wireGeo}>
        <lineBasicMaterial
          ref={wireMatRef}
          color="#1d242e"
          transparent
          opacity={0.34}
        />
      </lineSegments>
      {geometries.arcTubeGeos.map((tubeGeo, idx) => (
        <mesh key={idx} geometry={tubeGeo}>
          <shaderMaterial
            ref={(el) => {
              arcMatRefs.current[idx] = el;
            }}
            args={[arcShaderArgsList[idx]]}
          />
        </mesh>
      ))}
      {geometries.hubPositions.map((pos, idx) => (
        <mesh key={idx} position={pos} geometry={geometries.hubGeo}>
          <meshBasicMaterial
            ref={(el) => {
              hubMatRefs.current[idx] = el;
            }}
            color="#1d4ed8"
          />
        </mesh>
      ))}
    </group>
  );
}
