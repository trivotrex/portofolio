"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
} from "@react-three/postprocessing";
import { BlendFunction, ChromaticAberrationEffect } from "postprocessing";
import * as THREE from "three";
import { scrollTelemetry } from "@/lib/scroll";

export function PostEffects() {
  const caRef = useRef<ChromaticAberrationEffect>(null);
  const zeroOffset = useMemo(() => new THREE.Vector2(0, 0), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    scrollTelemetry.velocity = THREE.MathUtils.damp(
      scrollTelemetry.velocity,
      0,
      9.0,
      dt
    );
    scrollTelemetry.smoothVelocity = THREE.MathUtils.damp(
      scrollTelemetry.smoothVelocity,
      scrollTelemetry.velocity,
      10.0,
      dt
    );

    if (caRef.current) {
      const speed = Math.abs(scrollTelemetry.smoothVelocity);
      // Chromatic aberration activates strictly during rapid scroll motion (zero when stationary)
      const shift = speed > 0.35 ? Math.min((speed - 0.35) * 0.0014, 0.0026) : 0;
      caRef.current.offset.set(shift, shift * 0.65);
    }
  });

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.86}
        luminanceSmoothing={0.25}
        intensity={0.38}
      />
      <Noise premultiply blendFunction={BlendFunction.SOFT_LIGHT} opacity={0.032} />
      <ChromaticAberration
        ref={caRef}
        offset={zeroOffset}
        radialModulation
        modulationOffset={0.25}
      />
    </EffectComposer>
  );
}
