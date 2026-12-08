"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollTelemetry } from "@/lib/scroll";
import { disposeObject3D } from "@/lib/dispose";

interface SkillForgeNodesArtifactProps {
  slug: string;
}

const NODE_DIRECTIONS: readonly (readonly [number, number, number])[] = [
  [1.0, 0.2, 0.15],
  [-0.95, 0.45, -0.2],
  [0.2, 1.0, -0.35],
  [-0.25, -0.95, 0.3],
  [0.45, -0.35, 0.92],
  [-0.5, 0.15, -0.92],
];

export function SkillForgeNodesArtifact({
  slug,
}: SkillForgeNodesArtifactProps) {
  const rootRef = useRef<THREE.Group>(null);
  const coreMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const coreWireMatRef = useRef<THREE.LineBasicMaterial>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const nodeMatRefs = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);
  const nodeFrameMatRefs = useRef<(THREE.LineBasicMaterial | null)[]>([]);
  const linesRef = useRef<THREE.LineSegments>(null);
  const edgeMatRef = useRef<THREE.LineBasicMaterial>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const pulseMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const hoverSmoothRef = useRef(0);

  const pulseScratchRef = useRef(new THREE.Object3D());
  const edgeCoordsRef = useRef<Float32Array | null>(null);

  const geometries = useMemo(() => {
    const coreGeo = new THREE.OctahedronGeometry(0.46, 0);
    const coreWireGeo = new THREE.EdgesGeometry(
      new THREE.IcosahedronGeometry(0.68, 0),
      1
    );
    const nodeGeo = new THREE.BoxGeometry(0.28, 0.28, 0.28);
    const nodeFrameGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(0.36, 0.36, 0.36)
    );
    const pulseGeo = new THREE.OctahedronGeometry(0.038, 0);

    return { coreGeo, coreWireGeo, nodeGeo, nodeFrameGeo, pulseGeo };
  }, []);

  const paletteRef = useRef({
    frostCore: new THREE.Color("#cfd8e3"),
    darkCore: new THREE.Color("#182534"),
    frostNode: new THREE.Color("#1e242d"),
    darkNode: new THREE.Color("#dce8f5"),
    frostAccent: new THREE.Color("#1d4ed8"),
    darkAccent: new THREE.Color("#7dd3fc"),
    frostEdge: new THREE.Color("#434c57"),
    darkEdge: new THREE.Color("#6b87a3"),
  });

  useEffect(() => {
    // Initialize dynamic 12-edge (24 vertices * 3 floats) geometry buffer outside render
    const lines = linesRef.current;
    if (lines) {
      const positions = new Float32Array(12 * 2 * 3);
      edgeCoordsRef.current = positions;
      lines.geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
    }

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
        delta * (0.14 + hoverSmoothRef.current * 0.16);
      rootRef.current.rotation.x = Math.sin(t * 0.35) * 0.15;
    }

    const {
      frostCore,
      darkCore,
      frostNode,
      darkNode,
      frostAccent,
      darkAccent,
      frostEdge,
      darkEdge,
    } = paletteRef.current;

    if (coreMatRef.current) {
      coreMatRef.current.color.lerpColors(frostCore, darkCore, mix);
    }
    if (coreWireMatRef.current) {
      coreWireMatRef.current.color.lerpColors(frostAccent, darkAccent, mix);
    }
    if (pulseMatRef.current) {
      pulseMatRef.current.color.lerpColors(frostAccent, darkAccent, mix);
    }
    if (edgeMatRef.current) {
      edgeMatRef.current.color.lerpColors(frostEdge, darkEdge, mix);
    }

    const lines = linesRef.current;
    const positions = edgeCoordsRef.current;
    if (!lines || !positions) return;

    // Update orbital node positions and dynamic match-network edges
    const radiusBase = THREE.MathUtils.lerp(1.18, 0.96, hoverSmoothRef.current);
    const nodeCoords: [number, number, number][] = [];

    for (let i = 0; i < NODE_DIRECTIONS.length; i++) {
      const dir = NODE_DIRECTIONS[i];
      const breathe = Math.sin(t * 1.4 + i * 1.05) * 0.12;
      const r = radiusBase + breathe;
      const nx = dir[0] * r;
      const ny = dir[1] * r;
      const nz = dir[2] * r;
      nodeCoords.push([nx, ny, nz]);

      const mesh = nodeRefs.current[i];
      if (mesh) {
        mesh.position.set(nx, ny, nz);
        mesh.rotation.x += delta * 0.45;
        mesh.rotation.y += delta * 0.55;
      }

      const nodeMat = nodeMatRefs.current[i];
      if (nodeMat) {
        nodeMat.color.lerpColors(frostNode, darkNode, mix);
      }
      const frameMat = nodeFrameMatRefs.current[i];
      if (frameMat) {
        frameMat.color.lerpColors(frostAccent, darkAccent, mix);
      }

      // Segment from center (0,0,0) to node i
      const baseIdx = i * 6;
      positions[baseIdx] = 0;
      positions[baseIdx + 1] = 0;
      positions[baseIdx + 2] = 0;
      positions[baseIdx + 3] = nx;
      positions[baseIdx + 4] = ny;
      positions[baseIdx + 5] = nz;
    }

    // Ring edges connecting adjacent nodes
    for (let i = 0; i < NODE_DIRECTIONS.length; i++) {
      const next = (i + 1) % NODE_DIRECTIONS.length;
      const ringIdx = (6 + i) * 6;
      positions[ringIdx] = nodeCoords[i][0];
      positions[ringIdx + 1] = nodeCoords[i][1];
      positions[ringIdx + 2] = nodeCoords[i][2];
      positions[ringIdx + 3] = nodeCoords[next][0];
      positions[ringIdx + 4] = nodeCoords[next][1];
      positions[ringIdx + 5] = nodeCoords[next][2];
    }

    const posAttr = lines.geometry.getAttribute("position");
    if (posAttr instanceof THREE.BufferAttribute) {
      posAttr.needsUpdate = true;
    }

    // Animate 12 signal pulse packets along all 12 match-network struts
    if (pulsesRef.current) {
      const pulseScratch = pulseScratchRef.current;
      const speed = 0.52 + hoverSmoothRef.current * 0.35;
      for (let i = 0; i < 12; i++) {
        const edgeIdx = i * 6;
        const ax = positions[edgeIdx];
        const ay = positions[edgeIdx + 1];
        const az = positions[edgeIdx + 2];
        const bx = positions[edgeIdx + 3];
        const by = positions[edgeIdx + 4];
        const bz = positions[edgeIdx + 5];

        const phase = (t * speed + i * 0.19) % 1;
        pulseScratch.position.set(
          ax + (bx - ax) * phase,
          ay + (by - ay) * phase,
          az + (bz - az) * phase
        );
        const pulseScale =
          (0.65 + Math.sin(phase * Math.PI) * 0.65) *
          (1 + hoverSmoothRef.current * 0.25);
        pulseScratch.scale.setScalar(pulseScale);
        pulseScratch.rotation.set(t * 1.4, t * 1.1, 0);
        pulseScratch.updateMatrix();
        pulsesRef.current.setMatrixAt(i, pulseScratch.matrix);
      }
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef}>
      <mesh geometry={geometries.coreGeo}>
        <meshPhysicalMaterial
          ref={coreMatRef}
          color="#d2dae3"
          roughness={0.22}
          metalness={0.12}
          transparent
          opacity={0.85}
        />
      </mesh>
      <lineSegments geometry={geometries.coreWireGeo}>
        <lineBasicMaterial
          ref={coreWireMatRef}
          color="#1d4ed8"
          transparent
          opacity={0.65}
        />
      </lineSegments>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          ref={edgeMatRef}
          color="#4b5563"
          transparent
          opacity={0.52}
        />
      </lineSegments>

      <instancedMesh
        ref={pulsesRef}
        args={[geometries.pulseGeo, undefined, 12]}
        frustumCulled={false}
      >
        <meshBasicMaterial
          ref={pulseMatRef}
          color="#1d4ed8"
          transparent
          opacity={0.92}
        />
      </instancedMesh>

      {NODE_DIRECTIONS.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
          geometry={geometries.nodeGeo}
        >
          <meshPhysicalMaterial
            ref={(el) => {
              nodeMatRefs.current[idx] = el;
            }}
            color="#111317"
            roughness={0.3}
            metalness={0.45}
          />
          <lineSegments geometry={geometries.nodeFrameGeo}>
            <lineBasicMaterial
              ref={(el) => {
                nodeFrameMatRefs.current[idx] = el;
              }}
              color="#1d4ed8"
              transparent
              opacity={0.55}
            />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}
