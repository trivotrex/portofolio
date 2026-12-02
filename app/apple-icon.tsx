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
          backgroundColor: "#161513",
          borderRadius: "40px",
          border: "4px solid rgba(239, 233, 222, 0.14)",
        }}
      >
        <svg width="128" height="128" viewBox="0 0 32 32" fill="none">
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
    ),
    { ...size }
  );
}
