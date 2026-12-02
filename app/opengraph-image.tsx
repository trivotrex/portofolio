import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name} — Data Science, Full-Stack & Creative Tech`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#161513",
          color: "#efe9de",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(239, 233, 222, 0.08)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              borderRadius: "10px",
              backgroundColor: "#1c1a18",
              border: "1px solid rgba(239, 233, 222, 0.16)",
            }}
          >
            <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
              <rect x="6" y="7" width="3" height="18" rx="1.2" fill="#efe9de" />
              <path
                d="M9 8L23 24"
                stroke="#efe9de"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <rect x="23" y="13" width="3" height="12" rx="1.2" fill="#efe9de" />
              <circle cx="24.5" cy="8.5" r="2.6" fill="#d49b54" />
            </svg>
          </div>
          <span style={{ fontSize: "24px", color: "#efe9de", fontWeight: 500 }}>
            {PROFILE.handle}
          </span>
          <span style={{ fontSize: "20px", color: "#8a847a", marginLeft: "8px" }}>
            {`· ${PROFILE.location}`}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "56px",
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            {PROFILE.headline}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#aaa398",
              lineHeight: 1.45,
              maxWidth: "900px",
            }}
          >
            {`${PROFILE.name} — Universitas Ciputra Diamond Scholar, Full-Stack & Data Science, Classical Piano Craft.`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(239, 233, 222, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8a847a",
          }}
        >
          <span>SkillForge · Waygo · Unfoldly · UCDC · FYP · UCIC</span>
          <span style={{ color: "#d49b54" }}>{PROFILE.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
