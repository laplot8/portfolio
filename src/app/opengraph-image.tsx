import { ImageResponse } from "next/og";

import { personal } from "@/lib/data";

export const alt = `${personal.name} — ${personal.role} at ${personal.company}`;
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
          background: "#faf9f5",
          backgroundImage:
            "linear-gradient(to bottom right, #ffffff 0%, #faf9f5 55%, #f8ebdb 100%)",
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
          <div style={{ fontSize: 22, color: "#515b56", letterSpacing: 1 }}>
            {personal.availability}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontWeight: 700,
            color: "#19241f",
            lineHeight: 1.05,
          }}
        >
          {personal.name}
          <span style={{ color: "#a84013" }}>.</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 38,
            color: "#a84013",
          }}
        >
          {personal.role} at {personal.company}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 24,
            color: "#515b56",
            maxWidth: 900,
          }}
        >
          {personal.tagline}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 22,
            color: "#515b56",
            maxWidth: 900,
          }}
        >
          {personal.location} · React Native · Node.js · Next.js
        </div>
      </div>
    ),
    { ...size },
  );
}
