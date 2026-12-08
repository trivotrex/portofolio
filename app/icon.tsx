import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          border: "1px solid rgba(17, 19, 23, 0.25)",
        }}
      >
        <svg width="22" height="22" viewBox="0 0 32 32" fill="none">
          <polygon
            points="16,3 28,10 28,22 16,29 4,22 4,10"
            stroke="#111317"
            strokeWidth="2.4"
          />
          <circle cx="16" cy="16" r="3" fill="#1d4ed8" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
