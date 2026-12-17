import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/lib/data";
import { projectPath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl + "/", images: [siteUrl + "/profile.jpg"] },
    ...projects.map((p) => ({
      url: siteUrl + projectPath(p),
      images: p.cover ? [siteUrl + p.cover] : undefined,
    })),
  ];
}
