import * as THREE from "three";

const TEXTURE_KEYS = [
  "map",
  "alphaMap",
  "aoMap",
  "bumpMap",
  "displacementMap",
  "emissiveMap",
  "envMap",
  "lightMap",
  "metalnessMap",
  "normalMap",
  "roughnessMap",
] as const;

function disposeMaterial(material: THREE.Material): void {
  const record = material as unknown as Record<string, unknown>;
  for (const key of TEXTURE_KEYS) {
    const candidate = record[key];
    if (candidate instanceof THREE.Texture) {
      candidate.dispose();
    }
  }
  material.dispose();
}

export function disposeObject3D(root: THREE.Object3D | null): void {
  if (!root) return;

  root.traverse((child) => {
    const meshLike = child as THREE.Object3D & {
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    };

    if (meshLike.geometry) {
      meshLike.geometry.dispose();
    }

    if (meshLike.material) {
      if (Array.isArray(meshLike.material)) {
        meshLike.material.forEach(disposeMaterial);
      } else {
        disposeMaterial(meshLike.material);
      }
    }
  });
}
