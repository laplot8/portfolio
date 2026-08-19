import { ImageResponse } from "next/og";

import { personal } from "@/lib/data";

export const alt = `${personal.name} — ${personal.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0d",
          backgroundImage:
            "linear-gradient(to bottom right, #131318 0%, #0a0a0d 55%, #0a0a0d 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#22c55e",
            }}
          />
          <div style={{ fontSize: 22, color: "#9b9ba5", letterSpacing: 1 }}>
            {personal.availability}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 700,
            color: "#f5f5f1",
            lineHeight: 1.05,
          }}
        >
          {personal.name}
          <span style={{ color: "#f5a524" }}>.</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 38,
            color: "#f5a524",
          }}
        >
          {personal.role}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 24,
            color: "#9b9ba5",
            maxWidth: 900,
          }}
        >
          {personal.tagline}
        </div>
      </div>
    ),
    { ...size }
  );
}
