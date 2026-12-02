"use client";

import { useState } from "react";
import { Compass, Clock, MapPin } from "lucide-react";

interface TransitCorridor {
  id: string;
  city: string;
  line: string;
  coords: string;
  fare: string;
  headway: string;
  stations: string[];
  arcPath: string;
  points: { x: number; y: number; name: string }[];
}

const CORRIDORS: TransitCorridor[] = [
  {
    id: "jakarta",
    city: "Jakarta",
    line: "MRT North–South",
    coords: "6.2088° S, 106.8456° E",
    fare: "Rp 3.000 – 14.000",
    headway: "5 min",
    stations: ["Lebak Bulus", "Senayan", "Bundaran HI"],
    arcPath: "M 92 152 Q 146 98 192 84",
    points: [
      { x: 92, y: 152, name: "Lebak Bulus" },
      { x: 146, y: 108, name: "Senayan" },
      { x: 192, y: 84, name: "Bundaran HI" },
    ],
  },
  {
    id: "tokyo",
    city: "Tokyo",
    line: "Yamanote Loop",
    coords: "35.6762° N, 139.6503° E",
    fare: "¥150 – 210",
    headway: "3 min",
    stations: ["Shinjuku", "Tokyo", "Shibuya"],
    arcPath: "M 104 86 C 148 56, 206 88, 184 136 C 166 168, 92 146, 104 86",
    points: [
      { x: 104, y: 86, name: "Shinjuku" },
      { x: 186, y: 108, name: "Tokyo" },
      { x: 122, y: 148, name: "Shibuya" },
    ],
  },
  {
    id: "singapore",
    city: "Singapore",
    line: "Thomson–East Coast",
    coords: "1.3521° N, 103.8198° E",
    fare: "SGD 1.09 – 2.26",
    headway: "4 min",
    stations: ["Woodlands", "Orchard", "Marina Bay"],
    arcPath: "M 88 76 Q 138 112 198 148",
    points: [
      { x: 88, y: 76, name: "Woodlands" },
      { x: 140, y: 112, name: "Orchard" },
      { x: 198, y: 148, name: "Marina Bay" },
    ],
  },
];

export function WaygoAtlasPreview({ compact = false }: { compact?: boolean }) {
  const [selectedId, setSelectedId] = useState<string>("jakarta");
  const corridor =
    CORRIDORS.find((item) => item.id === selectedId) ?? CORRIDORS[0];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between bg-[var(--bg-deep)] text-[var(--text-primary)] ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
      }`}
    >
      {/* Top city switcher bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
          <Compass size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
          <span>3D Transit Atlas</span>
        </div>

        <div
          role="tablist"
          aria-label="Select sample transit corridor"
          className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-1"
        >
          {CORRIDORS.map((item) => {
            const active = item.id === corridor.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedId(item.id);
                }}
                className={`rounded-[6px] px-2.5 py-1 text-[12px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[var(--bg-raised)] text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.city}
              </button>
            );
          })}
        </div>
      </div>

      {/* Orthographic meridian globe + transit line */}
      <div className="my-4 grid items-center gap-4 sm:grid-cols-[1.15fr_1fr]">
        <div className="flex items-center justify-center">
          <svg
            viewBox="0 0 280 220"
            className="h-auto w-full max-w-[260px]"
            aria-label={`Orthographic route projection for ${corridor.city} ${corridor.line}`}
          >
            {/* Outer globe sphere */}
            <circle
              cx="140"
              cy="110"
              r="88"
              fill="var(--bg-card)"
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
            {/* Latitude parallels */}
            <ellipse
              cx="140"
              cy="110"
              rx="88"
              ry="28"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            <ellipse
              cx="140"
              cy="76"
              rx="78"
              ry="20"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            <ellipse
              cx="140"
              cy="144"
              rx="78"
              ry="20"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            {/* Meridian arcs */}
            <ellipse
              cx="140"
              cy="110"
              rx="40"
              ry="88"
              fill="none"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />
            <line
              x1="140"
              y1="22"
              x2="140"
              y2="198"
              stroke="var(--border-hairline)"
              strokeWidth="1"
            />

            {/* Active transit route arc */}
            <path
              d={corridor.arcPath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Station nodes */}
            {corridor.points.map((pt, idx) => (
              <g key={pt.name}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={idx === 1 ? 4.5 : 3.5}
                  fill={idx === 1 ? "var(--positive)" : "var(--text-primary)"}
                  stroke="var(--bg-deep)"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Telemetry & fare readout */}
        <div className="flex flex-col gap-3 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-2">
            <span className="text-[13px] font-medium text-[var(--text-primary)]">
              {corridor.line}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--positive)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--positive)]" />
              Active
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[12px] text-[var(--text-muted)]">Fare band</p>
              <p className="mt-0.5 font-mono text-[13px] font-medium tabular-nums text-[var(--text-primary)]">
                {corridor.fare}
              </p>
            </div>
            <div>
              <p className="text-[12px] text-[var(--text-muted)]">Headway</p>
              <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[13px] font-medium tabular-nums text-[var(--accent)]">
                <Clock size={14} strokeWidth={1.5} />
                {corridor.headway}
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--border-hairline)] pt-2">
            <p className="text-[12px] text-[var(--text-muted)]">Corridor stops</p>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
              {corridor.stations.join(" · ")}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom coordinate footer */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={14} strokeWidth={1.5} />
          {corridor.coords}
        </span>
        <span>Scroll camera · Geocoding</span>
      </div>
    </div>
  );
}
