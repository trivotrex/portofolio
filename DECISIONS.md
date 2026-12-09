# Engineering Decisions Log

## 1. React 19 + R3F v9 Ecosystem Pinning
- **Decision:** Installed `three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `@react-three/postprocessing@3.2.2`, `postprocessing@6.39.6`, and `gsap@3.15.1` alongside Next.js 15.3 and React 19, removing `framer-motion` and `motion`.
- **Rationale:** `@react-three/fiber@9.x` and `@react-three/postprocessing@3.2.x` natively declare React 19 peer compatibility without requiring `--legacy-peer-deps` or downgrading Next.js/React. Removing Framer Motion eliminated redundant animation runtime weight once GSAP + Lenis + R3F owned motion.

## 2. Typed TypeScript GLSL Shader Modules (`shaders/*.ts`)
- **Decision:** Exported vertex/fragment GLSL strings and `THREE.IUniform` factories from strictly typed `.ts` modules (`shaders/crystalFresnel.ts`, `shaders/orbitalArc.ts`, `shaders/dataTopology.ts`, `shaders/harmonicWave.ts`, `shaders/particleField.ts`) instead of raw `.glsl` imports.
- **Rationale:** Works identically across Next.js 15 webpack, Turbopack, Vitest, and `tsc --noEmit` without brittle webpack loader hacks, while guaranteeing strict TypeScript typing on every uniform.

## 3. Zero-Rerender Telemetry Store (`lib/scroll.ts`) & Piecewise Spline Remapping
- **Decision:** Continuous scroll progress, velocity, and pointer coordinates write into a mutable singleton (`scrollTelemetry`) read directly in `useFrame` and `requestAnimationFrame` DOM refs. Discrete listeners fire only on chapter transitions, focus lock changes, and scene readiness.
- **Rationale:** Updating React state on Lenis scroll ticks or pointer moves starves 60fps WebGL rendering. Additionally, `remapProgressToSplineT` maps exact DOM station scroll positions (`0.39` Waygo, `0.54` SkillForge, `0.69` Data Topology) onto the uniform `CatmullRomCurve3` parameter so each 3D artifact centers precisely beside its corresponding DOM station.

## 4. Headless Chromium Verification via `playwright-core` + System Chrome
- **Decision:** Used `playwright-core` targeting the installed system Chrome binary (`chrome.exe`) with SwiftShader WebGL flags (`--use-gl=angle --use-angle=swiftshader --enable-webgl --ignore-gpu-blocklist`).
- **Rationale:** Avoids downloading a separate ~200MB Chromium bundle while exercising true headless WebGL2 shader compilation, scroll telemetry, drawer focus, and mobile layout checks in CI/CLI.

## 5. Frost Mist Contrast Calibration (`#DCE1E7`)
- **Decision:** Set default Frost Mist canvas to `#DCE1E7`, primary ink `#111317`, structural hairlines `rgba(17, 19, 23, 0.09)`, and muted telemetry text `#626c78` (with Obsidian Dark `#090B0E` / `#E6ECF2` toggle).
- **Rationale:** Pure `#8A94A0` on `#DCE1E7` falls below WCAG 4.5:1 for small monospace telemetry readouts inside translucent frosted panels; `#626c78` preserves the cool slate telemetry tone while keeping small labels crisp and legible.

## 6. WebGL Context-Loss & Tiered Performance Fallback
- **Decision:** Added `classifyDeviceTier` (`high` | `medium` | `fallback`) plus live `webglcontextlost` / `webglcontextrestored` listeners in `SceneRoot.tsx` falling back to `ReducedMotionBackdrop`.
- **Rationale:** Prevents black canvases or uncaught exceptions on reduced-motion preferences, software renderers, or GPU context loss under memory pressure.

## 7. Deterministic Programmatic Lenis Scroll Arrival
- **Decision:** Programmatic `scrollTo(...)` calls in `SmoothScrollProvider.tsx` resolve element targets against `window.scrollY` and pass a finite `duration: 0.75` with cubic ease-out (`1 - (1 - t)^3`) to `lenis.scrollTo(...)`.
- **Rationale:** Relying solely on `lerp: 0.085` for programmatic waypoint jumps creates an asymptotic tail that can trigger browser/Playwright scroll-into-view interference during slow GPU frames; finite cubic ease-out lands deterministically with zero drift.

## 8. Lazy Three.js Chunk Isolation (`lib/cameraSpline.ts`)
- **Decision:** Extracted `createCameraSplines()` into `lib/cameraSpline.ts` and removed `import * as THREE from "three"` from `lib/scroll.ts` and `components/hud/Preloader.tsx`.
- **Rationale:** Kept Three.js strictly inside dynamically imported canvas chunks (`SceneRoot`, `HarmonicWavePlane`), cutting initial First Load JS on `/` from `282 kB` down to `179 kB` (`-103 kB`), `/projects/[slug]` from `224 kB` to `121 kB`, and `/resume` from `217 kB` to `115 kB`.

## 9. Self-Hosted Variable Fonts via `next/font/local`
- **Decision:** Replaced `next/font/google` (`Space_Grotesk`, `JetBrains_Mono`) with self-hosted `latin` variable `.woff2` files in `app/fonts/` loaded via `next/font/local` in `app/layout.tsx`, and bound `--font-mono` to `--font-code` in `app/globals.css`.
- **Rationale:** Eliminated intermittent Vercel CI build crashes caused by Google Fonts returning extensionless `/l/font?kit=` URLs to `next/font/google` (`vercel/next.js#99114`, observed on `dpl_Gf43Hj9XiXfVMGErBnQcGe7NUQxB`) while ensuring zero runtime network calls to external font CDNs and fixing the `--font-mono` CSS custom-property self-reference.

## 10. Next.js `16.5.1` & Native ESLint 9 Flat Config Upgrade
- **Decision:** Upgraded `next` and `eslint-config-next` to `16.5.1`, migrated `eslint.config.mjs` to native `eslint/config` + `eslint-config-next/core-web-vitals` & `eslint-config-next/typescript`, replaced effect-based external store sync with `useSyncExternalStore` (`lib/hooks.ts`), and moved mutable Three.js materials/uniforms to JSX refs in R3F canvas modules.
- **Rationale:** Picks up Next.js 16 Turbopack production builds, removes `@eslint/eslintrc` `FlatCompat` overhead, and satisfies React 19 / `eslint-plugin-react-hooks@7` immutability and ref rules without `eslint-disable` bypasses.

## 11. Editorial Exhibition Layout & Full-Width HUD Rail
- **Decision:** Replaced the sparse floating corner pills and narrow `max-w-[460px]` cards with a collision-free full-width `48px` frosted top HUD bar (`HudFrame.tsx`), a 12-column asymmetric Hero + 4-column live launchpad strip (`HeroChapter.tsx`), alternating 7:5 dual-pane browser showcase cards featuring freshly captured live product screenshots (`waygo.png`, `skillforge.png`, `unfoldly.png`) plus an interactive Data Topology inspection stage (`WorksChapter.tsx`), an asymmetric engineering & architecture bento (`ProfileChapter.tsx`), and a filterable on-page 9-certificate & 3-committee visual exhibition with a GSAP lightbox (`CredentialsChapter.tsx`, `CertificateLightbox.tsx`).
- **Rationale:** Eliminates empty scroll voids and top-left HUD text collisions while preserving the full 60fps persistent WebGL spline, custom GLSL shaders, Frost/Obsidian sync, and Web Audio synthesizer.
