import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name} — Software Engineering, Data Science & Spatial WebGL`;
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
          backgroundColor: "#dce1e7",
          color: "#111317",
          padding: "56px 68px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(17, 19, 23, 0.15)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "18px",
            color: "#626c78",
            letterSpacing: "0.12em",
          }}
        >
          <span>NATHANIEL BONAFENA // DEV + DATA</span>
          <span>01/05 // SPATIAL TELEMETRY</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "58px",
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            {PROFILE.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#3b434d",
              lineHeight: 1.4,
              maxWidth: "880px",
            }}
          >
            Software Engineering · Data Science · Custom GLSL WebGL Portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(17, 19, 23, 0.14)",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#626c78",
          }}
        >
          <span>WAYGO · SKILLFORGE · DATA TOPOLOGY · CLASSICAL PIANO</span>
          <span style={{ color: "#1d4ed8" }}>{PROFILE.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
