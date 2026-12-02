import { Music2 } from "lucide-react";

const REPERTOIRE_NOTES = [
  { key: "C4", hz: "261.63", role: "Tonic" },
  { key: "E4", hz: "329.63", role: "Mediant" },
  { key: "G4", hz: "392.00", role: "Dominant" },
  { key: "B4", hz: "493.88", role: "Leading" },
] as const;

export function PianoMediaPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-deep)] p-5 text-[var(--text-primary)]">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
          <Music2 size={16} strokeWidth={1.5} className="text-[var(--accent)]" />
          <span>Acoustic phrasing & visual study</span>
        </span>
        <span className="font-mono text-[12px] tabular-nums text-[var(--text-muted)]">
          A4 = 440 Hz
        </span>
      </div>

      {/* Minimalist staff lines & note markers */}
      <div className="my-5 rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-card)] px-4 py-5">
        <svg
          viewBox="0 0 320 76"
          className="h-auto w-full"
          aria-label="Musical staff notation diagram showing C major seventh chord intervals"
        >
          {[14, 26, 38, 50, 62].map((y) => (
            <line
              key={y}
              x1="8"
              y1={y}
              x2="312"
              y2={y}
              stroke="var(--border-strong)"
              strokeWidth="1"
            />
          ))}

          {/* Ledger line for C4 */}
          <line
            x1="56"
            y1="72"
            x2="84"
            y2="72"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />

          {[
            { cx: 70, cy: 72, accent: false },
            { cx: 130, cy: 62, accent: false },
            { cx: 190, cy: 50, accent: true },
            { cx: 250, cy: 38, accent: false },
          ].map((note, idx) => (
            <g key={idx}>
              <ellipse
                cx={note.cx}
                cy={note.cy}
                rx="7"
                ry="5"
                transform={`rotate(-18 ${note.cx} ${note.cy})`}
                fill={note.accent ? "var(--accent)" : "var(--text-primary)"}
              />
              <line
                x1={note.cx + 6}
                y1={note.cy}
                x2={note.cx + 6}
                y2={note.cy - 28}
                stroke={note.accent ? "var(--accent)" : "var(--text-primary)"}
                strokeWidth="1.25"
              />
            </g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-4 gap-2 border-t border-[var(--border-hairline)] pt-3">
        {REPERTOIRE_NOTES.map((item) => (
          <div key={item.key}>
            <p className="font-mono text-[12px] font-medium text-[var(--text-primary)]">
              {item.key}
            </p>
            <p className="font-mono text-[11px] tabular-nums text-[var(--text-muted)]">
              {item.hz} Hz
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
