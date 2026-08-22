import type { MetadataRoute } from "next";

import { personal } from "@/lib/data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personal.name} — Full-Stack & React Native Mobile Developer in Gujranwala, Pakistan`,
    short_name: personal.name,
    description: `${personal.name} is a Full-Stack & React Native Mobile App Developer building production-grade iOS/Android apps, web platforms, and REST microservices.`,
    lang: "en-US",
    dir: "ltr",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f8fafc",
    theme_color: "#d97706",
    categories: ["portfolio", "technology", "developer", "software", "business", "productivity"],
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png", purpose: "any" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png", purpose: "maskable" },
    ],
  };
}
