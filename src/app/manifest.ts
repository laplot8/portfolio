import type { MetadataRoute } from "next";

import { personal } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personal.name} — ${personal.role} at ${personal.company}`,
    short_name: personal.name,
    description: personal.tagline,
    lang: "en-US",
    dir: "ltr",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#faf9f5",
    theme_color: "#a84013",
    categories: ["portfolio", "technology", "developer", "software", "business", "productivity"],
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "maskable" },
    ],
  };
}
