import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#18181b",
      }}
    >
      <svg width="112" height="112" viewBox="0 0 32 32">
        <path
          d="M10 9v14M22 9v14M10 16h12"
          stroke="#fafafa"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>,
    size,
  );
}
