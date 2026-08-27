"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Eye, CheckCircle2 } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectMockup } from "@/components/project-mockup";
import { TiltCard } from "@/components/tilt-card";

const ProjectModal = dynamic(
  () => import("@/components/project-modal").then((m) => m.ProjectModal),
  { ssr: false }
);

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const smartMart = projects.find((p) => p.slug === "smartmart")!;
  const otherProjects = projects.filter((p) => p.slug !== "smartmart");

  useEffect(() => {
    window.dispatchEvent(new Event(selectedProject ? "cat:hide" : "cat:show"));
  }, [selectedProject]);

  return (
    <section id="projects" className="py-10 md:py-14">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-6 md:pt-9">
        <SectionHeading
          index="01 — FLAGSHIP SHOWCASE"
          title="Products I've Built & Shipped"
          description="Real-world mobile apps and full-stack web platforms engineered from architecture to release."
        />

        {/* 🏆 FLAGSHIP CASE STUDY: SmartMart */}
        <Reveal>
          <div className="glow-card overflow-hidden rounded-3xl border border-border-strong bg-surface p-5 sm:p-6 shadow-2xl">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span className="inline-block max-w-full rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary font-medium">
                  FLAGSHIP PRODUCT · 2026 RELEASE
                </span>
                <h3 className="mt-2 font-heading text-3xl font-bold sm:text-4xl text-foreground">
                  SmartMart
                </h3>
              </div>
              <Button
                type="button"
                onClick={() => setSelectedProject(smartMart)}
                className="w-full rounded-full font-mono text-xs sm:w-auto"
              >
                Inspect Case Study <Eye size={14} />
              </Button>
            </div>

            {/* SmartMart Interactive Device Display */}
            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {smartMart.description}
                </p>

                {/* Problem vs Solution Narrative */}
                <div className="mt-5 rounded-2xl border border-border bg-surface p-4 space-y-3">
                  <div>
                    <span className="font-mono text-xs text-primary tracking-wider uppercase">
                      Why This Approach?
                    </span>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {smartMart.problem}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-xs text-primary tracking-wider uppercase">
                      My Role & Contribution
                    </span>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {smartMart.contribution}
                    </p>
                  </div>
                </div>

                {/* Core Feature Highlights */}
                <div className="mt-5">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                    Key Architectural Accomplishments
                  </span>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-foreground/90">
                    {smartMart.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-primary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {smartMart.tech.map((t) => (
                    <Badge key={t} variant="primary">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Interactive Mockup Component */}
              <div className="lg:col-span-5">
                <ProjectMockup slug="smartmart" />
              </div>
            </div>
          </div>
        </Reveal>

        {/* 📦 SECONDARY PROJECTS GRID */}
        <div className="mt-8">
          <h3 className="font-mono text-xs tracking-wider text-muted-foreground uppercase mb-6">
            Other Notable Works & Case Studies
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1} className="h-full">
                <TiltCard maxTilt={6} className="h-full rounded-2xl">
                  <div className="glow-card flex h-full flex-col rounded-2xl border border-border bg-surface p-4 transition-all hover:border-border-strong">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-primary">
                        {project.year}
                      </span>
                      <span className="rounded-full bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                        {project.status === "shipped" ? "Shipped" : "In Progress"}
                      </span>
                    </div>

                    <h4 className="mt-3 font-heading text-xl font-bold text-foreground">
                      {project.name}
                    </h4>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {project.tagline}
                    </p>

                    <div className="mt-4">                      <ProjectMockup slug={project.slug} />
                    </div>

                    <div className="mt-6 flex-1" />

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-3">
                      <div className="flex flex-wrap gap-1">
                        {project.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[10px] text-muted-foreground"
                          >
                            #{t.replace(/\s+/g, "")}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="flex items-center gap-1 font-mono text-xs text-primary hover:underline"
                      >
                        Details <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Deep-Dive Drawer Modal — chunk loads only on first open */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
