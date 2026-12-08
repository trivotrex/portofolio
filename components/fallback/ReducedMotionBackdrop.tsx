"use client";

export function ReducedMotionBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="spatial-hairline-grid absolute inset-0 opacity-60" />
      <svg
        viewBox="0 0 800 800"
        fill="none"
        className="absolute left-1/2 top-1/2 h-[72vmin] w-[72vmin] -translate-x-1/2 -translate-y-1/2 opacity-20"
      >
        <circle
          cx="400"
          cy="400"
          r="280"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <polygon
          points="400,90 670,245 670,555 400,710 130,555 130,245"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <polygon
          points="400,170 595,285 595,515 400,630 205,515 205,285"
          stroke="var(--signal-accent)"
          strokeWidth="1"
        />
        <line
          x1="400"
          y1="90"
          x2="400"
          y2="710"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <line
          x1="130"
          y1="245"
          x2="670"
          y2="555"
          stroke="currentColor"
          strokeWidth="0.75"
        />
        <line
          x1="670"
          y1="245"
          x2="130"
          y2="555"
          stroke="currentColor"
          strokeWidth="0.75"
        />
      </svg>
    </div>
  );
}
