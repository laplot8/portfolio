import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

export function ProjectCard({
  project,
  delay = 0,
}: {
  project: Project;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <TiltCard maxTilt={7} className="h-full rounded-2xl">
      <div className="glow-card flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-border-strong hover:shadow-lg hover:shadow-primary/5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold">
            {project.name}
          </h3>
          {project.status === "in-progress" ? (
            <Badge variant="secondary">In Progress</Badge>
          ) : (
            <span className="shrink-0 font-mono text-xs text-muted-foreground">
              {project.year}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-muted-foreground">
          {project.tagline}
        </p>

        <ul className="mt-4 space-y-2">
          {project.features.slice(0, 3).map((f) => (
            <li
              key={f}
              className="flex gap-2.5 text-sm leading-relaxed text-foreground/80"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="mt-6 flex-1" />

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all hover:gap-2.5 hover:underline"
          >
            View live
            <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : (
          <span className="font-mono text-xs text-muted-foreground">
            {project.status === "in-progress" ? "Building" : "Case study only"}
          </span>
        )}
      </div>
      </TiltCard>
    </Reveal>
  );
}
