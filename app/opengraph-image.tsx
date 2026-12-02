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
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              display: "flex",
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#d49b54",
            }}
          />
          <span style={{ fontSize: "24px", color: "#efe9de" }}>
            {PROFILE.handle}
          </span>
          <span style={{ fontSize: "20px", color: "#8a847a", marginLeft: "12px" }}>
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
              maxWidth: "860px",
            }}
          >
            {`${PROFILE.name} — Information Systems & Data Science, Full-Stack Engineering, and Classical Piano Craft.`}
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
          <span>SkillForge · Waygo · Unfoldly</span>
          <span style={{ color: "#d49b54" }}>{PROFILE.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
