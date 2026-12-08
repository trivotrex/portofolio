import * as THREE from "three";

export type HarmonicWaveUniforms = Record<string, THREE.IUniform<unknown>> & {
  uTime: THREE.IUniform<number>;
  uThemeMix: THREE.IUniform<number>;
  uPointer: THREE.IUniform<THREE.Vector2>;
  uFreqs: THREE.IUniform<THREE.Vector4>;
  uPulse: THREE.IUniform<number>;
};

export function createHarmonicWaveUniforms(): HarmonicWaveUniforms {
  return {
    uTime: { value: 0 },
    uThemeMix: { value: 0 },
    uPointer: { value: new THREE.Vector2(0.5, 0.5) },
    uFreqs: { value: new THREE.Vector4(1.0, 1.498, 1.888, 2.245) },
    uPulse: { value: 0 },
  };
}

export const harmonicWaveVertex = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const harmonicWaveFragment = /* glsl */ `
uniform float uTime;
uniform float uThemeMix;
uniform vec2 uPointer;
uniform vec4 uFreqs;
uniform float uPulse;

varying vec2 vUv;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  vec2 ptr = uPointer * 2.0 - 1.0;
  float distPtr = length(p - ptr * 0.65);

  float tension = 1.0 + ptr.x * 0.18;
  float phaseShift = ptr.y * 1.6;

  float w1 = sin((p.x * 4.5 * uFreqs.x * tension) + uTime * 1.1 + phaseShift);
  float w2 = sin((p.x * 4.5 * uFreqs.y * tension) - uTime * 0.85 + p.y * 1.5);
  float w3 = sin((p.x * 4.5 * uFreqs.z) + uTime * 1.35 - p.y * 2.1);
  float w4 = sin((p.x * 4.5 * uFreqs.w) - uTime * 0.95 + distPtr * 3.0);

  float combined = (w1 * 0.34 + w2 * 0.28 + w3 * 0.22 + w4 * 0.16);
  float envelope = exp(-abs(p.y) * 1.35);
  float standing = combined * envelope * (1.0 + uPulse * 0.65);

  float ribbonA = 1.0 - smoothstep(0.0, 0.045, abs(p.y - standing * 0.42));
  float ribbonB = 1.0 - smoothstep(0.0, 0.032, abs(p.y - (w1 * w2) * 0.36 * envelope));
  float ribbonC = 1.0 - smoothstep(0.0, 0.025, abs(p.y + standing * 0.28));

  float ring = exp(-abs(distPtr - (0.38 - uPulse * 0.32)) * 22.0) * uPulse;

  float gridX = 1.0 - smoothstep(0.0, 0.015, abs(fract(vUv.x * 16.0 - 0.5) - 0.5));
  float gridY = 1.0 - smoothstep(0.0, 0.015, abs(fract(vUv.y * 8.0 - 0.5) - 0.5));
  float grid = max(gridX, gridY) * 0.12;

  vec3 frostBg = vec3(0.84, 0.87, 0.90);
  vec3 frostLine = vec3(0.08, 0.10, 0.14);
  vec3 frostAccent = vec3(0.11, 0.31, 0.85);

  vec3 darkBg = vec3(0.05, 0.06, 0.08);
  vec3 darkLine = vec3(0.88, 0.92, 0.96);
  vec3 darkAccent = vec3(0.49, 0.83, 0.99);

  vec3 bg = mix(frostBg, darkBg, uThemeMix);
  vec3 line = mix(frostLine, darkLine, uThemeMix);
  vec3 accent = mix(frostAccent, darkAccent, uThemeMix);

  vec3 color = bg;
  color = mix(color, line, grid);
  color = mix(color, accent, clamp(ribbonB * 0.55 + ring * 0.8, 0.0, 1.0));
  color = mix(color, line, clamp(ribbonA * 0.9 + ribbonC * 0.5, 0.0, 1.0));

  gl_FragColor = vec4(color, 1.0);
}
`;
