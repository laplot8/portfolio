import type { Project } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
export function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="space-y-5 leading-relaxed">
      {project.role && <p className="kicker">My role · {project.role}</p>}
      <p>{project.description}</p>
      {project.liveUrl && (
        <a
          className="action"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {project.featured ? "Download Android APK" : "Visit website"}
          <ArrowUpRight size={16} />
        </a>
      )}
      {project.problem && (
        <>
          <h2 className="kicker">Checkout challenge</h2>
          <p>{project.problem}</p>
        </>
      )}
      {project.contribution && <p>{project.contribution}</p>}
      <h2 className="kicker">
        {project.role ? "My contributions" : "Inside the product"}
      </h2>
      <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-primary">
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <p className="text-sm font-medium">{project.tech.join(" · ")}</p>
    </div>
  );
}
