import type { SVGProps } from "react";

interface AcousticMonogramProps extends SVGProps<SVGSVGElement> {
  accentColor?: string;
}

export function AcousticMonogram({
  accentColor = "var(--accent)",
  className = "h-6 w-6",
  ...props
}: AcousticMonogramProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="1.5"
        y="1.5"
        width="29"
        height="29"
        rx="7.5"
        fill="var(--bg-card)"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
      />
      {/* Left stem (ivory bar) */}
      <rect x="8" y="9" width="2.5" height="14" rx="1" fill="currentColor" />
      {/* Center harmonic key bridge */}
      <path
        d="M10.5 9.5L21.5 22.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Right stem (ivory bar) */}
      <rect x="21.5" y="13" width="2.5" height="10" rx="1" fill="currentColor" />
      {/* Brass tuning pin */}
      <circle cx="22.75" cy="9.75" r="2.25" fill={accentColor} />
    </svg>
  );
}
