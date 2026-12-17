import { ImageResponse } from "next/og";
import { personal, type Project } from "@/lib/data";

export function projectPreview(project: Project) {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf9f5",
          color: "#19271f",
          width: "100%",
          height: "100%",
          padding: 72,
          borderTop: "16px solid #a84013",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#a84013" }}>
          {personal.name} / Selected work
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: project.name.length > 28 ? 66 : 84,
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            {project.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 33,
              color: "#47554d",
            }}
          >
            {project.tagline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a84013" }}>
          {project.tech.slice(0, 3).join(" · ")}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
