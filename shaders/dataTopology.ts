import * as THREE from "three";
import { GLSL_SIMPLEX_3D } from "@/shaders/noise";

export type DataTopologyUniforms = Record<string, THREE.IUniform<unknown>> & {
  uTime: THREE.IUniform<number>;
  uThemeMix: THREE.IUniform<number>;
  uHover: THREE.IUniform<number>;
  uContourDensity: THREE.IUniform<number>;
};

export function createDataTopologyUniforms(): DataTopologyUniforms {
  return {
    uTime: { value: 0 },
    uThemeMix: { value: 0 },
    uHover: { value: 0 },
    uContourDensity: { value: 9.0 },
  };
}

const TOPOLOGY_HEIGHT_FN = /* glsl */ `
${GLSL_SIMPLEX_3D}

float topologyElevation(vec2 p, float t, float hoverBoost) {
  vec2 c1 = vec2(sin(t * 0.32) * 0.42, cos(t * 0.26) * 0.35);
  vec2 c2 = vec2(-0.55 + cos(t * 0.22) * 0.18, 0.48);
  vec2 c3 = vec2(0.52, -0.5 + sin(t * 0.28) * 0.16);

  float g1 = exp(-dot(p - c1, p - c1) * 3.4) * 0.56;
  float g2 = exp(-dot(p - c2, p - c2) * 5.1) * 0.38;
  float g3 = exp(-dot(p - c3, p - c3) * 4.5) * 0.32;

  float simplexField = snoise(vec3(p * 1.85, t * 0.24)) * 0.13;
  float microRidge = snoise(vec3(p * 3.8 + vec2(4.2, -1.7), t * 0.32)) * 0.045;
  return (g1 + g2 + g3 + simplexField + microRidge) * (1.0 + hoverBoost * 0.18);
}
`;

export const dataTopologyVertex = /* glsl */ `
uniform float uTime;
uniform float uHover;

varying float vElevation;
varying vec2 vUv;

${TOPOLOGY_HEIGHT_FN}

void main() {
  vUv = uv;
  vec2 normPos = position.xy / 1.4;
  float elev = topologyElevation(normPos, uTime, uHover);
  vElevation = elev;

  vec3 displaced = vec3(position.x, position.y, elev);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
}
`;

export const dataTopologyFragment = /* glsl */ `
uniform float uThemeMix;
uniform float uHover;
uniform float uContourDensity;

varying float vElevation;
varying vec2 vUv;

void main() {
  float scaled = vElevation * uContourDensity;
  float dist = abs(fract(scaled - 0.5) - 0.5) / max(fwidth(scaled), 0.0001);
  float contourLine = 1.0 - min(dist, 1.0);

  vec2 gridUv = vUv * 12.0;
  vec2 grid = abs(fract(gridUv - 0.5) - 0.5) / max(fwidth(gridUv), 0.0001);
  float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);

  float edgeFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x)
                 * smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);

  vec3 frostLow = vec3(0.68, 0.73, 0.79);
  vec3 frostHigh = vec3(0.11, 0.31, 0.85);
  vec3 frostContour = vec3(0.07, 0.09, 0.12);

  vec3 darkLow = vec3(0.09, 0.12, 0.16);
  vec3 darkHigh = vec3(0.49, 0.83, 0.99);
  vec3 darkContour = vec3(0.86, 0.92, 0.97);

  vec3 lowCol = mix(frostLow, darkLow, uThemeMix);
  vec3 highCol = mix(frostHigh, darkHigh, uThemeMix);
  vec3 lineCol = mix(frostContour, darkContour, uThemeMix);

  float t = clamp(vElevation * 1.35, 0.0, 1.0);
  vec3 base = mix(lowCol, highCol, t);
  vec3 color = mix(base, lineCol, clamp(contourLine * 0.85 + gridLine * 0.24, 0.0, 1.0));

  float alpha = edgeFade * clamp(0.24 + contourLine * 0.66 + t * 0.25 + uHover * 0.1, 0.0, 0.94);
  gl_FragColor = vec4(color, alpha);
}
`;

export const dataTopologyPointsVertex = /* glsl */ `
uniform float uTime;
uniform float uHover;

varying float vElevation;
varying vec2 vUv;

${TOPOLOGY_HEIGHT_FN}

void main() {
  vUv = uv;
  vec2 normPos = position.xy / 1.4;
  float elev = topologyElevation(normPos, uTime, uHover);
  vElevation = elev;

  vec3 displaced = vec3(position.x, position.y, elev + 0.025);
  vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
  gl_PointSize = clamp((18.0 + elev * 16.0) / max(-mvPos.z, 1.0), 1.8, 5.5);
  gl_Position = projectionMatrix * mvPos;
}
`;

export const dataTopologyPointsFragment = /* glsl */ `
uniform float uThemeMix;
uniform float uHover;

varying float vElevation;
varying vec2 vUv;

void main() {
  vec2 c = gl_PointCoord - vec2(0.5);
  float r = length(c);
  if (r > 0.5) discard;

  float disc = 1.0 - smoothstep(0.24, 0.5, r);
  float t = clamp(vElevation * 1.4, 0.0, 1.0);

  vec3 frostCol = mix(vec3(0.22, 0.28, 0.36), vec3(0.11, 0.31, 0.85), t);
  vec3 darkCol = mix(vec3(0.45, 0.55, 0.65), vec3(0.58, 0.88, 1.0), t);

  vec3 color = mix(frostCol, darkCol, uThemeMix);
  float alpha = disc * clamp(0.42 + t * 0.55 + uHover * 0.15, 0.0, 0.96);
  gl_FragColor = vec4(color, alpha);
}
`;
