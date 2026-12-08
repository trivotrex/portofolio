import * as THREE from "three";
import { GLSL_SIMPLEX_3D } from "@/shaders/noise";

export type CrystalFresnelUniforms = Record<string, THREE.IUniform<unknown>> & {
  uTime: THREE.IUniform<number>;
  uThemeMix: THREE.IUniform<number>;
  uPointer: THREE.IUniform<THREE.Vector2>;
  uDispersion: THREE.IUniform<number>;
};

export function createCrystalFresnelUniforms(): CrystalFresnelUniforms {
  return {
    uTime: { value: 0 },
    uThemeMix: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uDispersion: { value: 0.085 },
  };
}

export const crystalFresnelVertex = /* glsl */ `
${GLSL_SIMPLEX_3D}

uniform float uTime;
uniform vec2 uPointer;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;
varying float vNoise;

void main() {
  float pointerInfluence = dot(normalize(position.xy + vec2(0.0001)), uPointer) * 0.04;
  float n = snoise(position * 1.15 + vec3(uTime * 0.18, uTime * 0.12, -uTime * 0.14));
  float displacement = n * 0.055 + pointerInfluence;

  vec3 displaced = position + normal * displacement;
  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);

  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - worldPos.xyz);
  vLocalPos = displaced;
  vNoise = n;

  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`;

export const crystalFresnelFragment = /* glsl */ `
uniform float uTime;
uniform float uThemeMix;
uniform float uDispersion;

varying vec3 vWorldNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;
varying float vNoise;

vec3 sampleEnvBand(vec3 dir) {
  float sky = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
  float band = smoothstep(0.35, 0.65, sin(dir.x * 3.1 + dir.z * 2.2 + uTime * 0.2) * 0.5 + 0.5);

  vec3 frostBase = mix(vec3(0.62, 0.68, 0.76), vec3(0.96, 0.98, 1.0), sky);
  vec3 frostAccent = vec3(0.24, 0.42, 0.72);
  vec3 frostEnv = mix(frostBase, frostAccent, band * 0.18);

  vec3 darkBase = mix(vec3(0.07, 0.10, 0.14), vec3(0.42, 0.56, 0.68), sky);
  vec3 darkAccent = vec3(0.49, 0.83, 0.98);
  vec3 darkEnv = mix(darkBase, darkAccent, band * 0.34);

  return mix(frostEnv, darkEnv, uThemeMix);
}

void main() {
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(vViewDir);
  float ndotv = max(dot(N, V), 0.0);

  float fresnel = pow(1.0 - ndotv, 2.75);
  vec3 R = reflect(-V, N);

  vec3 refrR = refract(-V, N, 0.74 - uDispersion);
  vec3 refrG = refract(-V, N, 0.74);
  vec3 refrB = refract(-V, N, 0.74 + uDispersion);

  float cR = sampleEnvBand(refrR + vec3(0.03, 0.0, 0.0)).r;
  float cG = sampleEnvBand(refrG).g;
  float cB = sampleEnvBand(refrB - vec3(0.03, 0.0, 0.0)).b;
  vec3 refracted = vec3(cR, cG, cB);

  vec3 keyLight = normalize(vec3(0.55, 0.85, 0.65));
  vec3 halfVec = normalize(keyLight + V);
  float spec = pow(max(dot(N, halfVec), 0.0), 38.0);

  float lattice = abs(fract(vLocalPos.y * 4.5 + vNoise * 0.6) - 0.5);
  float scanLine = 1.0 - smoothstep(0.0, 0.06, lattice);

  vec3 frostRim = vec3(0.14, 0.24, 0.42);
  vec3 darkRim = vec3(0.76, 0.91, 1.0);
  vec3 rimColor = mix(frostRim, darkRim, uThemeMix);

  vec3 reflected = sampleEnvBand(R);
  vec3 surfaceColor = mix(refracted, reflected, fresnel * 0.65);
  surfaceColor += rimColor * fresnel * mix(0.35, 0.85, uThemeMix);
  surfaceColor += vec3(1.0) * spec * mix(0.42, 0.62, uThemeMix);
  surfaceColor = mix(surfaceColor, rimColor, scanLine * 0.14);

  float alpha = clamp(mix(0.32, 0.84, fresnel) + spec * 0.25, 0.28, 0.92);
  gl_FragColor = vec4(surfaceColor, alpha);
}
`;
