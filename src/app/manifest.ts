import type { MetadataRoute } from "next";

import { personal } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personal.name} — Full-Stack & React Native Mobile Developer`,
    short_name: personal.name,
    description: personal.subtagline,
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0a0a0d",
    theme_color: "#0a0a0d",
    categories: ["portfolio", "technology", "developer", "software"],
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "maskable" },
    ],
  };
}
