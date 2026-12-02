/**
 * Centralized motion & pacing configuration for niel.dev
 * Tweak timing, easing curves, spring physics, and scroll distances here.
 */

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;
export const EASE_CURTAIN = [0.76, 0, 0.24, 1] as const;
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/** Welcome Screen ("The Overture") — ~1.4s total choreography */
export const WELCOME_CONFIG = {
  /** sessionStorage flag so the overture plays once per browser session */
  sessionKey: "portfolio_intro_seen",
  /** Counter & monogram reveal duration (ms) */
  counterDurationMs: 920,
  /** Brief beat at 100 before curtain lifts (ms) */
  holdAtCompleteMs: 60,
  /** Upward clip-path curtain lift duration (seconds) */
  curtainExitDuration: 0.46,
  /** Subtle scale-in applied to the Hero underneath as the curtain lifts */
  heroInitialScale: 1.04,
  /** Hero scale-in duration (seconds) */
  heroScaleDuration: 0.72,
} as const;

/** Lenis desktop smooth-scroll tuning (automatically disabled on touch & reduced motion) */
export const LENIS_CONFIG = {
  lerp: 0.09,
  duration: 1.1,
  wheelMultiplier: 0.95,
  smoothWheel: true,
} as const;

/** Top 2px scroll-progress hairline spring */
export const SPRING_PROGRESS = {
  stiffness: 220,
  damping: 32,
  restDelta: 0.001,
} as const;

/** Shared-layout pill indicator spring (FloatingChapterNav & project filters) */
export const SPRING_PILL = {
  type: "spring" as const,
  stiffness: 380,
  damping: 32,
  mass: 0.7,
};

/** Act 1 — Hero staggered masked line reveal & gentle scroll parallax */
export const HERO_MOTION = {
  lineDuration: 0.62,
  lineStagger: 0.075,
  contentDelay: 0.16,
  /** Downward parallax translation in pixels as Hero exits top of viewport */
  parallaxDistancePx: 56,
} as const;

/** Act 2 — Story word-by-word illumination */
export const STORY_MOTION = {
  /** Opacity of unread words before illumination */
  dimWordOpacity: 0.16,
  /** Opacity of illuminated words */
  litWordOpacity: 1,
  /** Overlap window per word across scroll progress */
  wordWindow: 0.045,
} as const;

/** Act 3 — Stacking project cards (desktop >= 768px) */
export const STACK_CARD_MOTION = {
  /** Target scale when covered by the next card */
  minScale: 0.95,
  /** Maximum dark dimming overlay opacity when covered */
  maxDimOpacity: 0.34,
  /** Base sticky top offset in px (clears top navbar + floating chapter pill) */
  stickyTopBasePx: 136,
  /** Per-card cascading sticky offset increment in px */
  stickyTopStepPx: 22,
} as const;

/** Act 4 — Contact finale kinetic CTA & toast */
export const FINALE_MOTION = {
  lineDuration: 0.65,
  lineStagger: 0.08,
  toastDurationMs: 2400,
} as const;
