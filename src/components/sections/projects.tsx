import { projects } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { ProjectFeatured } from "@/components/project-featured";
import { ProjectCard } from "@/components/project-card";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="container-px mx-auto max-w-6xl py-20 md:py-28">
      <SectionHeading
        index="03 — Projects"
        title="Things I've shipped"
        description="One flagship product end to end, plus a few others worth a look."
      />

      <div className="space-y-6">
        {featured.map((project) => (
          <ProjectFeatured key={project.slug} project={project} />
        ))}
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, i) => (
          <ProjectCard key={project.slug} project={project} delay={(i % 3) * 0.08} />
        ))}
      </div>
    </section>
  );
}
