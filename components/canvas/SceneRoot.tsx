"use client";

import {
  Component,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { FLAGSHIP_PROJECTS } from "@/data/projects";
import { markSceneReady, scrollTelemetry } from "@/lib/scroll";
import { SpatialEnvironment } from "@/components/canvas/SpatialEnvironment";
import { HeroPolyhedron } from "@/components/canvas/HeroPolyhedron";
import { ParticleField } from "@/components/canvas/ParticleField";
import { CameraRig } from "@/components/canvas/CameraRig";
import { PostEffects } from "@/components/canvas/PostEffects";
import { ArtifactStation } from "@/components/canvas/artifacts/ArtifactStation";
import { WaygoGlobeArtifact } from "@/components/canvas/artifacts/WaygoGlobeArtifact";
import { SkillForgeNodesArtifact } from "@/components/canvas/artifacts/SkillForgeNodesArtifact";
import { DataTopologyArtifact } from "@/components/canvas/artifacts/DataTopologyArtifact";
import { ReducedMotionBackdrop } from "@/components/fallback/ReducedMotionBackdrop";
import type { DeviceTierConfig } from "@/types/portfolio";

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function SceneController({
  wrapperRef,
}: {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { gl, scene, camera } = useThree();
  const compiledRef = useRef(false);
  const lastAttrRef = useRef<string>("");

  const frostBg = useMemo(() => new THREE.Color("#dce1e7"), []);
  const darkBg = useMemo(() => new THREE.Color("#090b0e"), []);
  const activeColor = useMemo(() => new THREE.Color("#dce1e7"), []);

  useEffect(() => {
    scene.background = activeColor.clone();
    scene.fog = new THREE.FogExp2("#dce1e7", 0.052);

    return () => {
      scene.fog = null;
    };
  }, [activeColor, scene]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    scrollTelemetry.themeMix = THREE.MathUtils.damp(
      scrollTelemetry.themeMix,
      scrollTelemetry.targetThemeMix,
      9.5,
      dt
    );

    activeColor.lerpColors(frostBg, darkBg, scrollTelemetry.themeMix);
    if (scene.background instanceof THREE.Color) {
      scene.background.copy(activeColor);
    }
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.copy(activeColor);
      scene.fog.density = THREE.MathUtils.lerp(
        0.052,
        0.058,
        scrollTelemetry.themeMix
      );
    }

    if (wrapperRef.current) {
      const state =
        scrollTelemetry.themeMix < 0.015
          ? "light"
          : scrollTelemetry.themeMix > 0.985
            ? "dark"
            : "transitioning";
      if (state !== lastAttrRef.current) {
        wrapperRef.current.dataset.webglTheme = state;
        lastAttrRef.current = state;
      }
    }

    if (!compiledRef.current) {
      compiledRef.current = true;
      gl.compile(scene, camera);
      markSceneReady();
    }
  });

  return null;
}

interface SceneRootProps {
  tierConfig: DeviceTierConfig;
}

export function SceneRoot({ tierConfig }: SceneRootProps) {
  const [contextLost, setContextLost] = useState(false);
  const canvasElRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const handleContextLost = useCallback((event: Event) => {
    event.preventDefault();
    setContextLost(true);
  }, []);

  const handleContextRestored = useCallback(() => {
    setContextLost(false);
  }, []);

  useEffect(() => {
    const el = canvasElRef.current;
    if (!el) return;
    return () => {
      el.removeEventListener("webglcontextlost", handleContextLost);
      el.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, [handleContextLost, handleContextRestored]);

  if (!tierConfig.enableWebGL) {
    return <ReducedMotionBackdrop />;
  }

  if (contextLost) {
    return (
      <>
        <ReducedMotionBackdrop />
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-16 left-6 z-20 border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[var(--ink-telemetry)] backdrop-blur-md"
        >
          WEBGL_CONTEXT_LOST // STATIC_FALLBACK_ACTIVE
        </div>
      </>
    );
  }

  return (
    <div
      ref={wrapperRef}
      data-webgl-theme="light"
      className="fixed inset-0 z-0"
      aria-hidden="true"
    >
      <WebGLErrorBoundary fallback={<ReducedMotionBackdrop />}>
        <Canvas
          dpr={tierConfig.dpr}
          camera={{ position: [0, 0.25, 6.8], fov: 42, near: 0.1, far: 110 }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
          }}
          onCreated={({ gl }) => {
            const dom = gl.domElement;
            if (canvasElRef.current && canvasElRef.current !== dom) {
              canvasElRef.current.removeEventListener(
                "webglcontextlost",
                handleContextLost
              );
              canvasElRef.current.removeEventListener(
                "webglcontextrestored",
                handleContextRestored
              );
            }
            canvasElRef.current = dom;
            dom.addEventListener("webglcontextlost", handleContextLost);
            dom.addEventListener("webglcontextrestored", handleContextRestored);
          }}
        >
          <SceneController wrapperRef={wrapperRef} />
          <CameraRig />
          <SpatialEnvironment />
          <HeroPolyhedron detail={tierConfig.geometryDetail} />
          <ParticleField count={tierConfig.particleCount} />

          {FLAGSHIP_PROJECTS.map((project) => {
            if (!project.artifact) return null;
            return (
              <ArtifactStation key={project.slug} project={project}>
                {() => {
                  if (project.artifact?.kind === "waygo-globe") {
                    return (
                      <WaygoGlobeArtifact
                        slug={project.slug}
                        detail={tierConfig.geometryDetail}
                      />
                    );
                  }
                  if (project.artifact?.kind === "skillforge-nodes") {
                    return <SkillForgeNodesArtifact slug={project.slug} />;
                  }
                  return (
                    <DataTopologyArtifact
                      slug={project.slug}
                      detail={tierConfig.geometryDetail}
                    />
                  );
                }}
              </ArtifactStation>
            );
          })}

          {tierConfig.enablePostProcessing && <PostEffects />}
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
