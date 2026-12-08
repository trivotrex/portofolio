import * as THREE from "three";

export type ParticleFieldUniforms = Record<string, THREE.IUniform<unknown>> & {
  uTime: THREE.IUniform<number>;
  uThemeMix: THREE.IUniform<number>;
};

export function createParticleFieldUniforms(): ParticleFieldUniforms {
  return {
    uTime: { value: 0 },
    uThemeMix: { value: 0 },
  };
}

export const particleFieldVertex = /* glsl */ `
varying vec2 vUv;
varying float vDepthFade;

void main() {
  vUv = uv;
  vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  float dist = -mvPos.z;
  vDepthFade = smoothstep(36.0, 8.0, dist) * smoothstep(2.4, 4.6, dist);
  gl_Position = projectionMatrix * mvPos;
}
`;

export const particleFieldFragment = /* glsl */ `
uniform float uThemeMix;

varying vec2 vUv;
varying float vDepthFade;

void main() {
  float d = length(vUv - vec2(0.5));
  if (d > 0.5) discard;

  float alpha = (1.0 - smoothstep(0.2, 0.5, d)) * vDepthFade * mix(0.48, 0.62, uThemeMix);

  vec3 frostCol = vec3(0.14, 0.18, 0.24);
  vec3 darkCol = vec3(0.72, 0.84, 0.94);
  vec3 color = mix(frostCol, darkCol, uThemeMix);

  gl_FragColor = vec4(color, alpha);
}
`;
