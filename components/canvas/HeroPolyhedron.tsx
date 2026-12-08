"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  createCrystalFresnelUniforms,
  crystalFresnelFragment,
  crystalFresnelVertex,
} from "@/shaders/crystalFresnel";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";
import type { DeviceTierConfig } from "@/types/portfolio";

interface HeroPolyhedronProps {
  detail: DeviceTierConfig["geometryDetail"];
}

export function HeroPolyhedron({ detail }: HeroPolyhedronProps) {
  const { viewport } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const outerRef = useRef<THREE.Mesh>(null);
  const outerMatRef = useRef<THREE.ShaderMaterial>(null);
  const innerRef = useRef<THREE.LineSegments>(null);
  const innerMatRef = useRef<THREE.LineBasicMaterial>(null);
  const ringRef = useRef<THREE.Group>(null);
  const ringMatRef = useRef<THREE.LineBasicMaterial>(null);

  const isWideDesktop = viewport.aspect > 1.25;
  const xPos = isWideDesktop ? 1.15 : 0.0;
  const yPos = isWideDesktop ? 0.14 : 0.42;

  const outerShaderArgs = useMemo(
    () => ({
      uniforms: createCrystalFresnelUniforms(),
      vertexShader: crystalFresnelVertex,
      fragmentShader: crystalFresnelFragment,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
    }),
    []
  );

  const geometries = useMemo(() => {
    const subdivisions = detail === "high" ? 2 : 1;
    const outerGeo = new THREE.IcosahedronGeometry(1.52, subdivisions);

    const coreIco = new THREE.IcosahedronGeometry(1.08, 1);
    const innerGeo = new THREE.EdgesGeometry(coreIco, 12);
    coreIco.dispose();

    const ringPoints: number[] = [];
    const ringRadius = 2.15;
    const segments = 96;
    for (let i = 0; i < segments; i++) {
      const a0 = (i / segments) * Math.PI * 2;
      const a1 = ((i + 1) / segments) * Math.PI * 2;
      ringPoints.push(
        Math.cos(a0) * ringRadius,
        0,
        Math.sin(a0) * ringRadius,
        Math.cos(a1) * ringRadius,
        0,
        Math.sin(a1) * ringRadius
      );
      if (i % 6 === 0) {
        const innerR = ringRadius - 0.12;
        ringPoints.push(
          Math.cos(a0) * innerR,
          0,
          Math.sin(a0) * innerR,
          Math.cos(a0) * ringRadius,
          0,
          Math.sin(a0) * ringRadius
        );
      }
    }
    const ringGeo = new THREE.BufferGeometry();
    ringGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(ringPoints, 3)
    );

    return { outerGeo, innerGeo, ringGeo };
  }, [detail]);

  const paletteRef = useRef({
    frostWireColor: new THREE.Color("#111317"),
    darkWireColor: new THREE.Color("#d5e5f5"),
    frostRingColor: new THREE.Color("#1d4ed8"),
    darkRingColor: new THREE.Color("#7dd3fc"),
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
    const {
      frostWireColor,
      darkWireColor,
      frostRingColor,
      darkRingColor,
    } = paletteRef.current;

    if (outerMatRef.current) {
      outerMatRef.current.uniforms.uTime.value = t;
      outerMatRef.current.uniforms.uThemeMix.value = mix;
      (outerMatRef.current.uniforms.uPointer.value as THREE.Vector2).set(
        scrollTelemetry.mouseNdcX,
        scrollTelemetry.mouseNdcY
      );
    }

    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.14;
      outerRef.current.rotation.x = THREE.MathUtils.damp(
        outerRef.current.rotation.x,
        scrollTelemetry.mouseNdcY * 0.24 + Math.sin(t * 0.35) * 0.08,
        3.5,
        delta
      );
      outerRef.current.rotation.z = THREE.MathUtils.damp(
        outerRef.current.rotation.z,
        -scrollTelemetry.mouseNdcX * 0.18,
        3.5,
        delta
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.22;
      innerRef.current.rotation.x += delta * 0.09;
    }
    if (innerMatRef.current) {
      innerMatRef.current.color.lerpColors(frostWireColor, darkWireColor, mix);
      innerMatRef.current.opacity = THREE.MathUtils.lerp(0.38, 0.56, mix);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = THREE.MathUtils.damp(
        ringRef.current.rotation.z,
        0.34 + scrollTelemetry.mouseNdcX * 0.12,
        3,
        delta
      );
      ringRef.current.rotation.x = THREE.MathUtils.damp(
        ringRef.current.rotation.x,
        0.48 - scrollTelemetry.mouseNdcY * 0.12,
        3,
        delta
      );
      ringRef.current.rotation.y += delta * 0.08;
    }
    if (ringMatRef.current) {
      ringMatRef.current.color.lerpColors(frostRingColor, darkRingColor, mix);
    }
  });

  return (
    <group ref={rootRef} position={[xPos, yPos, 0]}>
      <mesh ref={outerRef} geometry={geometries.outerGeo}>
        <shaderMaterial ref={outerMatRef} args={[outerShaderArgs]} />
      </mesh>
      <lineSegments ref={innerRef} geometry={geometries.innerGeo}>
        <lineBasicMaterial
          ref={innerMatRef}
          color="#111317"
          transparent
          opacity={0.45}
        />
      </lineSegments>
      <group ref={ringRef} rotation={[0.48, 0, 0.34]}>
        <lineSegments geometry={geometries.ringGeo}>
          <lineBasicMaterial
            ref={ringMatRef}
            color="#1d4ed8"
            transparent
            opacity={0.38}
          />
        </lineSegments>
      </group>
    </group>
  );
}
