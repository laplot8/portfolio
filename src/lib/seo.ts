import { personal, projects, siteUrl, type Project } from "./data";

export const projectPath = (project: Project) => `/projects/${project.slug}`;
const personId = siteUrl + "/#umar";
const person = {
  "@type": "Person",
  "@id": personId,
  name: personal.name,
  jobTitle: personal.role,
  url: siteUrl + "/",
  email: personal.email,
  image: siteUrl + "/profile.jpg",
  worksFor: {
    "@type": "Organization",
    name: personal.company,
    url: personal.companyUrl,
  },
  sameAs: [
    personal.linkedin,
    personal.github,
    personal.facebook,
    personal.instagram,
  ],
};

export const profileGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      name: personal.name,
      url: siteUrl + "/",
    },
    {
      "@type": "ProfilePage",
      url: siteUrl + "/",
      isPartOf: { "@id": siteUrl + "/#website" },
      mainEntity: { "@id": personId },
      mentions: projects.map((p) => ({
        "@id": siteUrl + projectPath(p) + "#work",
        "@type": "CreativeWork",
        name: p.name,
        url: siteUrl + projectPath(p),
      })),
    },
    person,
  ],
};

export function projectGraph(p: Project) {
  const url = siteUrl + projectPath(p);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": url + "#work",
        name: p.name,
        description: p.tagline,
        url,
        mainEntityOfPage: url,
        image: p.cover ? siteUrl + p.cover : undefined,
        [p.role ? "contributor" : "creator"]: person,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: personal.name,
            item: siteUrl + "/",
          },
          { "@type": "ListItem", position: 2, name: p.name, item: url },
        ],
      },
    ],
  };
}
