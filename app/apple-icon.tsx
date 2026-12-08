import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#dce1e7",
          border: "4px solid rgba(17, 19, 23, 0.16)",
        }}
      >
        <svg width="116" height="116" viewBox="0 0 32 32" fill="none">
          <polygon
            points="16,3 28,10 28,22 16,29 4,22 4,10"
            stroke="#111317"
            strokeWidth="1.8"
          />
          <line x1="16" y1="3" x2="16" y2="29" stroke="#111317" strokeWidth="1" strokeOpacity="0.4" />
          <line x1="4" y1="10" x2="28" y2="22" stroke="#111317" strokeWidth="1" strokeOpacity="0.4" />
          <circle cx="16" cy="16" r="3.2" fill="#1d4ed8" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
