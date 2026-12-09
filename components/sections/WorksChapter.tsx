"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Crosshair,
  Database,
  Layers,
  Music2,
} from "lucide-react";
import { ARCHIVE_PROJECTS, SHOWCASE_WEBSITES, SITE_COPY } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { audioEngine } from "@/lib/audio";
import { scrollTelemetry } from "@/lib/scroll";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { ScrambleText } from "@/components/hud/ScrambleText";
import type { ProjectItem } from "@/types/portfolio";

interface WorksChapterProps {
  onInspectArtifact: (slug: string) => void;
}

type TopologyTab = "contour" | "sql" | "clusters";

const CLUSTER_ROWS = [
  { id: "C-01", segment: "Peak Commuter Corridor", share: "38.4%", silhouette: "0.74", feature: "Route Hops + Fare Ratio" },
  { id: "C-02", segment: "Campus Builder Cohorts", share: "29.1%", silhouette: "0.69", feature: "OTP Verification + Track" },
  { id: "C-03", segment: "Weekend Event Bursts", share: "19.8%", silhouette: "0.63", feature: "Seasonality Index" },
  { id: "C-04", segment: "Long-Tail Exploration", share: "12.7%", silhouette: "0.58", feature: "Cross-City Jump Rate" },
] as const;

const SQL_CTE_SNIPPET = `WITH cohort_windows AS (
  SELECT
    event_bucket,
    city_corridor,
    COUNT(*) AS arrivals,
    AVG(fit_score) OVER (
      PARTITION BY city_corridor
      ORDER BY event_bucket
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) AS rolling_density
  FROM spatial_telemetry_events
  GROUP BY event_bucket, city_corridor
)
SELECT * FROM cohort_windows
WHERE rolling_density >= 0.65
ORDER BY arrivals DESC;`;

function DataTopologyInteractiveStage() {
  const [tab, setTab] = useState<TopologyTab>("contour");

  return (
    <div className="flex h-full flex-col justify-between bg-[var(--bg-elevated)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--ink-telemetry)]">
          <Database size={14} strokeWidth={1.5} className="text-[var(--signal-accent)]" />
          <span>4,096 Vertex Elevation Tensor · KDE Bandwidth h=0.42</span>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Data topology inspection views">
          {(
            [
              { id: "contour", label: "KDE Surface" },
              { id: "sql", label: "SQL Cohort CTE" },
              { id: "clusters", label: "Cluster Fit" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => {
                audioEngine.playClickConfirm();
                setTab(item.id);
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className={`border px-2.5 py-1 font-mono text-[10px] transition-colors ${
                tab === item.id
                  ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-canvas)]"
                  : "border-[var(--hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "contour" && (
        <div className="my-auto py-4">
          <svg
            viewBox="0 0 640 270"
            fill="none"
            className="h-auto w-full text-[var(--ink-primary)]"
            aria-label="Multi-modal Gaussian KDE contour elevation plot"
          >
            {/* Coordinate frame */}
            <rect x="24" y="16" width="592" height="232" stroke="currentColor" strokeOpacity="0.16" />
            <line x1="24" y1="93" x2="616" y2="93" stroke="currentColor" strokeOpacity="0.08" />
            <line x1="24" y1="171" x2="616" y2="171" stroke="currentColor" strokeOpacity="0.08" />
            <line x1="220" y1="16" x2="220" y2="248" stroke="currentColor" strokeOpacity="0.08" />
            <line x1="420" y1="16" x2="420" y2="248" stroke="currentColor" strokeOpacity="0.08" />

            {/* Contour elevation bands */}
            <path d="M52 214 L152 156 L248 182 L364 84 L468 132 L588 198" stroke="currentColor" strokeWidth="1" strokeOpacity="0.24" />
            <path d="M52 192 L152 126 L248 160 L364 56 L468 106 L588 176" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
            <path d="M52 170 L152 94 L248 134 L364 38 L468 82 L588 152" stroke="var(--signal-accent)" strokeWidth="2" />

            {/* Modal centers */}
            <circle cx="152" cy="94" r="4.5" fill="var(--signal-accent)" />
            <circle cx="364" cy="38" r="5.5" fill="var(--signal-accent)" />
            <circle cx="468" cy="82" r="4" fill="currentColor" />

            <text x="164" y="90" fontSize="10" fill="currentColor" opacity="0.72" fontFamily="monospace">
              PEAK A (+0.81σ)
            </text>
            <text x="376" y="42" fontSize="10" fill="var(--signal-accent)" fontFamily="monospace">
              GLOBAL MAX (+1.94σ)
            </text>
          </svg>
        </div>
      )}

      {tab === "sql" && (
        <pre className="my-auto overflow-x-auto border border-[var(--hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-[11px] leading-[1.6] text-[var(--ink-primary)]">
          <code>{SQL_CTE_SNIPPET}</code>
        </pre>
      )}

      {tab === "clusters" && (
        <div className="my-auto overflow-x-auto border border-[var(--hairline)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-left font-mono text-[11px]">
            <thead>
              <tr className="border-b border-[var(--hairline)] bg-[var(--bg-canvas)] text-[10px] text-[var(--ink-telemetry)]">
                <th className="px-3 py-2 font-medium">CLUSTER</th>
                <th className="px-3 py-2 font-medium">COHORT SEGMENT</th>
                <th className="px-3 py-2 font-medium">SHARE</th>
                <th className="px-3 py-2 font-medium">SILHOUETTE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--hairline)]">
              {CLUSTER_ROWS.map((row) => (
                <tr key={row.id}>
                  <td className="px-3 py-2.5 text-[var(--signal-accent)]">{row.id}</td>
                  <td className="px-3 py-2.5 text-[var(--ink-primary)]">{row.segment}</td>
                  <td className="px-3 py-2.5 tabular-nums text-[var(--ink-secondary)]">{row.share}</td>
                  <td className="px-3 py-2.5 tabular-nums text-[var(--ink-primary)]">{row.silhouette}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] pt-3 font-mono text-[10px] text-[var(--ink-telemetry)]">
        <span>PIPELINE: PYTHON + POSTGRESQL · GLSL ISOLINES</span>
        <span>LOCK CAMERA FOR LIVE 3D MESH</span>
      </div>
    </div>
  );
}

function WebsiteShowcaseCard({
  project,
  reverseLayout,
  onInspectArtifact,
}: {
  project: ProjectItem;
  reverseLayout: boolean;
  onInspectArtifact: (slug: string) => void;
}) {
  const hasArtifact = Boolean(project.artifact);
  const specMetrics = project.artifact?.metrics ?? [
    { label: "Themes", value: "14 Curated" },
    { label: "Unboxing", value: "4 Mechanics" },
    { label: "Checkout", value: "Bayar.gg QRIS" },
  ];

  return (
    <article
      id={`work-${project.slug}`}
      onMouseEnter={() => {
        if (hasArtifact) {
          scrollTelemetry.hoveredSlug = project.slug;
        }
        audioEngine.playHoverTick();
      }}
      onMouseLeave={() => {
        if (scrollTelemetry.hoveredSlug === project.slug) {
          scrollTelemetry.hoveredSlug = null;
        }
      }}
      className="group scroll-mt-20 grid border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md transition-colors duration-200 hover:border-[var(--hairline-strong)] lg:grid-cols-12"
    >
      {/* 7-Col Browser-Framed Live Website Preview or Interactive Data Stage */}
      <div
        className={`flex flex-col border-b border-[var(--hairline)] lg:col-span-7 lg:border-b-0 ${
          reverseLayout ? "lg:order-2 lg:border-l" : "lg:order-1 lg:border-r"
        }`}
      >
        <div className="flex h-9 items-center justify-between border-b border-[var(--hairline)] bg-[var(--bg-elevated)] px-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 border border-[var(--hairline-strong)]" />
            <span className="h-2 w-2 border border-[var(--hairline-strong)]" />
            <span className="h-2 w-2 border border-[var(--hairline-strong)]" />
          </div>

          <span className="truncate border border-[var(--hairline)] bg-[var(--bg-surface)] px-3 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            {project.liveUrl ? `https://${project.domainLabel}` : project.domainLabel}
          </span>

          <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--ink-telemetry)]">
            <span className="h-1.5 w-1.5 bg-[var(--signal-accent)]" aria-hidden="true" />
            <span>{project.status}</span>
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full flex-1 overflow-hidden bg-[var(--bg-elevated)]">
          {project.previewType === "image" && project.previewImage ? (
            <Image
              src={project.previewImage.src}
              alt={project.previewImage.alt}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-top transition-transform duration-500 [transition-timing-function:var(--ease-expo)] group-hover:scale-[1.015]"
            />
          ) : (
            <DataTopologyInteractiveStage />
          )}
        </div>
      </div>

      {/* 5-Col Spec, Verified Live Features, Metrics & Actions */}
      <div
        className={`flex flex-col justify-between p-6 lg:col-span-5 lg:p-7 ${
          reverseLayout ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--ink-telemetry)]">
            <span>
              {project.index} · {project.category}
            </span>
            <span className="tabular-nums text-[var(--signal-accent)]">
              {project.artifact?.telemetryCode ?? `${project.year} · ${project.status}`}
            </span>
          </div>

          <h3 className="mt-3 text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] text-[var(--ink-primary)] sm:text-[30px]">
            <ScrambleText text={project.title} as="span" />
          </h3>

          {project.liveTagline && (
            <p className="mt-1.5 text-[14px] font-medium text-[var(--signal-accent)]">
              &ldquo;{project.liveTagline}&rdquo;
            </p>
          )}

          <p className="mt-3 text-[14px] leading-[1.62] text-[var(--ink-secondary)]">
            {project.summary}
          </p>

          {project.featurePills && project.featurePills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.featurePills.map((feat) => (
                <span
                  key={feat}
                  className="border border-[var(--hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-primary)]"
                >
                  {feat}
                </span>
              ))}
            </div>
          )}

          <dl className="mt-5 grid grid-cols-3 border border-[var(--hairline)] bg-[var(--bg-elevated)]">
            {specMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-2.5 ${
                  idx < specMetrics.length - 1 ? "border-r border-[var(--hairline)]" : ""
                }`}
              >
                <dt className="font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--ink-telemetry)]">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 font-mono text-[11px] font-medium text-[var(--ink-primary)]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="border border-[var(--hairline)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--hairline)] pt-4">
          {hasArtifact ? (
            <button
              type="button"
              onClick={() => {
                audioEngine.playClickConfirm();
                onInspectArtifact(project.slug);
              }}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-9 items-center gap-2 bg-[var(--ink-primary)] px-3.5 font-mono text-[11px] tracking-[0.04em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              <Crosshair size={14} strokeWidth={1.5} />
              <span>Focus 3D &amp; Dossier</span>
            </button>
          ) : project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-9 items-center gap-1.5 bg-[var(--ink-primary)] px-3.5 font-mono text-[11px] tracking-[0.04em] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
            >
              <span>Visit {project.domainLabel}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          ) : null}

          {hasArtifact && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => audioEngine.playClickConfirm()}
              onMouseEnter={() => audioEngine.playHoverTick()}
              className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3.5 font-mono text-[11px] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <span>{project.domainLabel}</span>
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          )}

          <Link
            href={`/projects/${project.slug}`}
            onClick={() => audioEngine.playClickConfirm()}
            onMouseEnter={() => audioEngine.playHoverTick()}
            className="ml-auto inline-flex h-9 items-center gap-1 border border-[var(--hairline)] px-3 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--hairline-strong)] hover:text-[var(--ink-primary)]"
          >
            <span>Case Study</span>
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function WorksChapter({ onInspectArtifact }: WorksChapterProps) {
  const { scrollTo } = useSmoothScroll();
  const figmaStudy = ARCHIVE_PROJECTS.find((p) => p.slug === "facebook-mobile-ui");
  const trivmuseStudy = ARCHIVE_PROJECTS.find(
    (p) => p.slug === "trivmuse-piano-studio"
  );

  return (
    <section
      id="works"
      aria-label="Shipped Websites and Spatial Systems"
      className="pointer-events-none relative scroll-mt-16 px-4 pb-20 pt-24 sm:px-8 lg:px-10"
    >
      <div id="artifacts" className="mx-auto max-w-7xl">
        {/* Section Header Strip */}
        <div className="pointer-events-auto mb-10 flex flex-col justify-between gap-4 border border-[var(--hairline)] bg-[var(--bg-surface)] p-6 backdrop-blur-md sm:flex-row sm:items-end sm:p-7">
          <div>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)]">
              <ScrambleText text={SITE_COPY.worksHeading} as="span" />
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
              {SITE_COPY.worksSubhead}
            </p>
          </div>
          <div className="shrink-0 border border-[var(--hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-[11px] tabular-nums text-[var(--ink-telemetry)]">
            02/06 · 4 Flagships · 2 Studies
          </div>
        </div>

        {/* 4 Full-Width Dual-Pane Live Website & Telemetry Cards */}
        <div className="pointer-events-auto space-y-8 lg:space-y-10">
          {SHOWCASE_WEBSITES.map((project, idx) => (
            <WebsiteShowcaseCard
              key={project.slug}
              project={project}
              reverseLayout={idx % 2 === 1}
              onInspectArtifact={onInspectArtifact}
            />
          ))}
        </div>

        {/* 2-Column Visual Craft & Media Studies Row */}
        <div className="pointer-events-auto mt-10 grid gap-6 lg:grid-cols-2">
          {figmaStudy && (
            <article className="group flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md transition-colors hover:border-[var(--hairline-strong)]">
              <div>
                <div className="grid grid-cols-4 gap-px border-b border-[var(--hairline)] bg-[var(--hairline)]">
                  <div className="relative col-span-3 aspect-[16/10] bg-[var(--bg-elevated)]">
                    <Image
                      src="/assets/full-figma-img.png"
                      alt="Complete 8-screen Facebook mobile UI/UX component system in Figma"
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 75vw, 35vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="grid grid-rows-3 gap-px bg-[var(--hairline)]">
                    {[
                      "/assets/facebook-home.png",
                      "/assets/facebook-marketplace.png",
                      "/assets/facebook-profile.png",
                    ].map((thumbSrc, idx) => (
                      <div key={thumbSrc} className="relative bg-[var(--bg-elevated)]">
                        <Image
                          src={thumbSrc}
                          alt={`Facebook mobile UI screen 0${idx + 1}`}
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 25vw, 12vw"
                          className="object-cover object-top"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-telemetry)]">
                    <span>{figmaStudy.index} · UI/UX Design Systems</span>
                    <span>8 Screens · 2025</span>
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {figmaStudy.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                    {figmaStudy.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline)] px-6 py-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-telemetry)]">
                  <Layers size={14} strokeWidth={1.5} />
                  <span>Figma · Reusable Primitives</span>
                </span>
                <Link
                  href={`/projects/${figmaStudy.slug}`}
                  onClick={() => audioEngine.playClickConfirm()}
                  className="inline-flex h-9 items-center gap-1.5 bg-[var(--ink-primary)] px-3.5 font-mono text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
                >
                  <span>Inspect 8 Screens</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </article>
          )}

          {trivmuseStudy && (
            <article className="flex flex-col justify-between border border-[var(--hairline)] bg-[var(--bg-surface)] backdrop-blur-md transition-colors hover:border-[var(--hairline-strong)]">
              <div>
                {/* Acoustic Visual Stave Header */}
                <div className="spatial-hairline-grid relative flex aspect-[16/7] flex-col justify-between border-b border-[var(--hairline)] bg-[var(--bg-elevated)] p-5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-telemetry)]">
                    <span className="inline-flex items-center gap-1.5 text-[var(--signal-accent)]">
                      <Music2 size={14} strokeWidth={1.5} />
                      <span>{PROFILE.trivmuse?.handle ?? "@trivmuse"}</span>
                    </span>
                    <span>{PROFILE.trivmuse?.email ?? "trivmuse@gmail.com"}</span>
                  </div>

                  <svg
                    viewBox="0 0 560 90"
                    fill="none"
                    className="my-auto h-16 w-full text-[var(--ink-primary)]"
                    aria-hidden="true"
                  >
                    {[18, 32, 46, 60, 74].map((y) => (
                      <line
                        key={y}
                        x1="0"
                        y1={y}
                        x2="560"
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity="0.2"
                      />
                    ))}
                    <path
                      d="M0 46 Q 70 10, 140 46 T 280 46 T 420 46 T 560 46"
                      stroke="var(--signal-accent)"
                      strokeWidth="2"
                    />
                    <path
                      d="M0 46 Q 55 76, 110 46 T 220 46 T 330 46 T 440 46 T 560 46"
                      stroke="currentColor"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </svg>

                  <div className="flex flex-wrap gap-2">
                    {(PROFILE.trivmuse?.channels ?? ["Instagram", "TikTok", "YouTube"]).map(
                      (channel) => (
                        <span
                          key={channel}
                          className="border border-[var(--hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-primary)]"
                        >
                          {channel}
                        </span>
                      )
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-telemetry)]">
                    <span>{trivmuseStudy.index} · Creative Practice</span>
                    <span>Classical Piano · Media</span>
                  </div>
                  <h3 className="mt-2.5 text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {trivmuseStudy.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
                    {trivmuseStudy.summary}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--hairline)] px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    audioEngine.playClickConfirm();
                    scrollTo("#harmonics", { offset: -64 });
                  }}
                  className="inline-flex h-9 items-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--bg-elevated)] px-3.5 font-mono text-[11px] text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                >
                  <span>Open Piano Lab</span>
                  <ArrowDown size={13} strokeWidth={1.5} />
                </button>
                <a
                  href={PROFILE.links.piano}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => audioEngine.playClickConfirm()}
                  className="inline-flex h-9 items-center gap-1.5 bg-[var(--ink-primary)] px-3.5 font-mono text-[11px] text-[var(--bg-canvas)] transition-opacity hover:opacity-88"
                >
                  <span>linktr.ee/trivmuse</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </a>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
