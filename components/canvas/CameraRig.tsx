"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { createCameraSplines } from "@/lib/cameraSpline";
import {
  remapProgressToSplineT,
  scrollTelemetry,
  subscribeFocus,
} from "@/lib/scroll";

export function CameraRig() {
  const { camera } = useThree();
  const { positionCurve, lookAtCurve } = useMemo(
    () => createCameraSplines(),
    []
  );

  const smoothProgressRef = useRef(0);
  const focusBlendRef = useRef({ value: 0 });
  const focusPosRef = useRef(new THREE.Vector3());
  const focusTargetRef = useRef(new THREE.Vector3());

  const scratchRef = useRef({
    splinePos: new THREE.Vector3(),
    splineTarget: new THREE.Vector3(),
    finalPos: new THREE.Vector3(),
    finalTarget: new THREE.Vector3(),
  });

  useEffect(() => {
    const focusBlend = focusBlendRef.current;
    const unsubscribe = subscribeFocus((slug) => {
      gsap.killTweensOf(focusBlend);

      if (!slug) {
        gsap.to(focusBlend, {
          value: 0,
          duration: 0.78,
          ease: "power3.out",
        });
        return;
      }

      const project = FLAGSHIP_PROJECTS.find((item) => item.slug === slug);
      if (!project?.artifact) return;

      const [px, py, pz] = project.artifact.cameraFocusPosition;
      const [tx, ty, tz] = project.artifact.cameraFocusTarget;
      focusPosRef.current.set(px, py, pz);
      focusTargetRef.current.set(tx, ty, tz);

      gsap.to(focusBlend, {
        value: 1,
        duration: 0.88,
        ease: "power3.inOut",
      });
    });

    return () => {
      unsubscribe();
      gsap.killTweensOf(focusBlend);
    };
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const scratch = scratchRef.current;

    // Smoothly damp scroll progress for cinematic camera inertia
    smoothProgressRef.current = THREE.MathUtils.damp(
      smoothProgressRef.current,
      scrollTelemetry.progress,
      6.5,
      dt
    );
    const p = remapProgressToSplineT(smoothProgressRef.current);

    positionCurve.getPointAt(p, scratch.splinePos);
    lookAtCurve.getPointAt(p, scratch.splineTarget);

    // Subtle pointer parallax along camera horizontal/vertical axes
    const parallaxScale = 1 - focusBlendRef.current.value * 0.65;
    scratch.splinePos.x += scrollTelemetry.mouseNdcX * 0.28 * parallaxScale;
    scratch.splinePos.y += scrollTelemetry.mouseNdcY * 0.18 * parallaxScale;

    const blend = focusBlendRef.current.value;
    if (blend > 0.0005) {
      scratch.finalPos.lerpVectors(
        scratch.splinePos,
        focusPosRef.current,
        blend
      );
      scratch.finalTarget.lerpVectors(
        scratch.splineTarget,
        focusTargetRef.current,
        blend
      );
    } else {
      scratch.finalPos.copy(scratch.splinePos);
      scratch.finalTarget.copy(scratch.splineTarget);
    }

    camera.position.copy(scratch.finalPos);
    camera.lookAt(scratch.finalTarget);
  });

  return null;
}
