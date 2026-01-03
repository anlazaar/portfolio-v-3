import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Anass Lazaar Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#050505",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: "bold" }}>ANASS LAZAAR</div>
        <div style={{ fontSize: 30, color: "#EB5939", marginTop: 20 }}>
          SYSTEM ARCHITECT — OUJDA
        </div>
        {/* Simple grid lines decoration */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 60,
            fontSize: 20,
            opacity: 0.5,
          }}
        >
          2026 / PORTFOLIO
        </div>
      </div>
    ),
    { ...size }
  );
}
