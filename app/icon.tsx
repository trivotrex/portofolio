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
          backgroundColor: "#161513",
          borderRadius: "8px",
          border: "1px solid rgba(239, 233, 222, 0.18)",
          position: "relative",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
          <rect x="6" y="7" width="3.2" height="18" rx="1.2" fill="#efe9de" />
          <path
            d="M9.2 8.2L22.8 23.8"
            stroke="#efe9de"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="22.8" y="13" width="3.2" height="12" rx="1.2" fill="#efe9de" />
          <circle cx="24.4" cy="8.6" r="2.8" fill="#d49b54" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
