import * as THREE from "three";

export type OrbitalArcUniforms = Record<string, THREE.IUniform<unknown>> & {
  uTime: THREE.IUniform<number>;
  uThemeMix: THREE.IUniform<number>;
  uHover: THREE.IUniform<number>;
  uSpeed: THREE.IUniform<number>;
  uPhaseOffset: THREE.IUniform<number>;
};

export function createOrbitalArcUniforms(phaseOffset = 0): OrbitalArcUniforms {
  return {
    uTime: { value: 0 },
    uThemeMix: { value: 0 },
    uHover: { value: 0 },
    uSpeed: { value: 0.42 },
    uPhaseOffset: { value: phaseOffset },
  };
}

export const orbitalArcVertex = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;

void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const orbitalArcFragment = /* glsl */ `
uniform float uTime;
uniform float uThemeMix;
uniform float uHover;
uniform float uSpeed;
uniform float uPhaseOffset;

varying vec2 vUv;
varying vec3 vNormal;

void main() {
  float endFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);

  float packetCoord = fract(vUv.x * 1.4 - uTime * (uSpeed + uHover * 0.25) + uPhaseOffset);
  float pulse = pow(packetCoord, 7.0);
  float trail = smoothstep(0.35, 1.0, packetCoord) * 0.28;

  vec3 frostBase = vec3(0.24, 0.30, 0.38);
  vec3 frostPulse = vec3(0.11, 0.31, 0.85);

  vec3 darkBase = vec3(0.28, 0.36, 0.44);
  vec3 darkPulse = vec3(0.49, 0.83, 0.99);

  vec3 baseColor = mix(frostBase, darkBase, uThemeMix);
  vec3 pulseColor = mix(frostPulse, darkPulse, uThemeMix);

  float energy = clamp(pulse + trail + uHover * 0.22, 0.0, 1.35);
  vec3 color = mix(baseColor, pulseColor, clamp(energy, 0.0, 1.0));
  color += pulseColor * pulse * mix(0.25, 0.75, uThemeMix);

  float alpha = endFade * clamp(0.26 + energy * 0.74, 0.0, 0.98);
  gl_FragColor = vec4(color, alpha);
}
`;
