"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  createParticleFieldUniforms,
  particleFieldFragment,
  particleFieldVertex,
} from "@/shaders/particleField";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";

interface ParticleFieldProps {
  count: number;
}

interface ParticleSimulation {
  count: number;
  base: Float32Array;
  current: Float32Array;
  velocity: Float32Array;
  scales: Float32Array;
}

function createParticleSimulation(count: number): ParticleSimulation {
  const base = new Float32Array(count * 3);
  const current = new Float32Array(count * 3);
  const velocity = new Float32Array(count * 3);
  const scales = new Float32Array(count);

  // Deterministic seeded LCG so repeat mounts produce identical spatial density
  let seed = 133742;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count);
    const z = THREE.MathUtils.lerp(6.5, -36.0, t) + (nextRand() - 0.5) * 2.4;
    const corridorY = z * 0.48;
    const x = (nextRand() - 0.5) * 14.5;
    const y = corridorY + (nextRand() - 0.5) * 7.5;

    const idx = i * 3;
    base[idx] = x;
    base[idx + 1] = y;
    base[idx + 2] = z;

    current[idx] = x;
    current[idx + 1] = y;
    current[idx + 2] = z;

    scales[i] = 0.55 + nextRand() * 1.35;
  }

  return { count, base, current, velocity, scales };
}

export function ParticleField({ count }: ParticleFieldProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { camera } = useThree();

  const shaderArgs = useMemo(
    () => ({
      uniforms: createParticleFieldUniforms(),
      vertexShader: particleFieldVertex,
      fragmentShader: particleFieldFragment,
      transparent: true,
      depthWrite: false,
    }),
    []
  );

  const simulationRef = useRef<ParticleSimulation | null>(null);

  useEffect(() => {
    simulationRef.current = createParticleSimulation(count);
  }, [count]);

  // Pre-allocated scratch math objects (zero allocations per frame)
  const scratchRef = useRef({
    dummy: new THREE.Object3D(),
    ndc: new THREE.Vector2(),
    raycaster: new THREE.Raycaster(),
    planeNormal: new THREE.Vector3(),
    planePoint: new THREE.Vector3(),
    plane: new THREE.Plane(),
    cursorWorld: new THREE.Vector3(),
    camDir: new THREE.Vector3(),
  });

  useEffect(() => {
    const mesh = meshRef.current;
    return () => {
      disposeObject3D(mesh);
    };
  }, []);

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh || count === 0) return;

    if (!simulationRef.current || simulationRef.current.count !== count) {
      simulationRef.current = createParticleSimulation(count);
    }

    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t;
      matRef.current.uniforms.uThemeMix.value = scrollTelemetry.themeMix;
    }

    const scratch = scratchRef.current;

    // Project pointer ray onto a view-aligned plane 5.5 units ahead of camera
    camera.getWorldDirection(scratch.camDir);
    scratch.planeNormal.copy(scratch.camDir).negate();
    scratch.planePoint
      .copy(camera.position)
      .addScaledVector(scratch.camDir, 5.5);
    scratch.plane.setFromNormalAndCoplanarPoint(
      scratch.planeNormal,
      scratch.planePoint
    );

    scratch.ndc.set(scrollTelemetry.mouseNdcX, scrollTelemetry.mouseNdcY);
    scratch.raycaster.setFromCamera(scratch.ndc, camera);
    const hasHit = scratch.raycaster.ray.intersectPlane(
      scratch.plane,
      scratch.cursorWorld
    );

    const { base, current, velocity, scales } = simulationRef.current;
    const repelRadius = 2.6;
    const repelRadiusSq = repelRadius * repelRadius;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const bx = base[idx] + Math.sin(t * 0.38 + i * 0.17) * 0.14;
      const by = base[idx + 1] + Math.cos(t * 0.32 + i * 0.23) * 0.14;
      const bz = base[idx + 2];

      let px = current[idx];
      let py = current[idx + 1];
      let pz = current[idx + 2];

      let vx = velocity[idx];
      let vy = velocity[idx + 1];
      let vz = velocity[idx + 2];

      if (hasHit) {
        const dx = px - scratch.cursorWorld.x;
        const dy = py - scratch.cursorWorld.y;
        const dz = pz - scratch.cursorWorld.z;
        const distSq = dx * dx + dy * dy + dz * dz;

        if (distSq < repelRadiusSq && distSq > 0.0001) {
          const dist = Math.sqrt(distSq);
          const force = ((repelRadius - dist) / repelRadius) * 14.0 * dt;
          vx += (dx / dist) * force;
          vy += (dy / dist) * force;
          vz += (dz / dist) * force;
        }
      }

      // Spring back toward ambient drift anchor + damping
      vx += (bx - px) * 3.8 * dt;
      vy += (by - py) * 3.8 * dt;
      vz += (bz - pz) * 3.8 * dt;

      const damp = Math.exp(-5.2 * dt);
      vx *= damp;
      vy *= damp;
      vz *= damp;

      px += vx * dt;
      py += vy * dt;
      pz += vz * dt;

      current[idx] = px;
      current[idx + 1] = py;
      current[idx + 2] = pz;
      velocity[idx] = vx;
      velocity[idx + 1] = vy;
      velocity[idx + 2] = vz;

      scratch.dummy.position.set(px, py, pz);
      scratch.dummy.quaternion.copy(camera.quaternion);
      scratch.dummy.scale.setScalar(scales[i]);
      scratch.dummy.updateMatrix();
      mesh.setMatrixAt(i, scratch.dummy.matrix);
    }

    mesh.instanceMatrix.needsUpdate = true;
  });

  if (count === 0) return null;

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      frustumCulled={false}
    >
      <planeGeometry args={[0.044, 0.044]} />
      <shaderMaterial ref={matRef} args={[shaderArgs]} />
    </instancedMesh>
  );
}
