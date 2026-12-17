"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowUpRight,
  Plus,
  GraduationCap,
  Printer,
  PlusSquare,
  MapPinned,
  ShoppingBag,
} from "lucide-react";
import { projectPath } from "@/lib/seo";
import { projects, type Project } from "@/lib/data";
import { SectionHeading } from "../section-heading";
import { Reveal } from "../reveal";

const ProjectModal = dynamic(() =>
  import("../project-modal").then((m) => m.ProjectModal),
);
const icons = {
  "aps-school-college": GraduationCap,

  smartmart: ShoppingBag,
  foodonroute: MapPinned,
};
const labels = {
  shipped: "Live",
  "launch-ready": "Launch ready",
  demo: "Interactive demo",
  production: "Production phase",
  "in-progress": "In development",
  concept: "Concept",
};

function Cover({ project }: { project: Project }) {
  const Icon = icons[project.slug as keyof typeof icons];
  return (
    <div aria-hidden="true" className={`cover cover-${project.slug}`}>
      {project.slug === "eellaa-studio" ? (
        <div className="text-center text-[#634137]">
          <div className="font-serif text-4xl tracking-[0.13em]">EELLAA</div>
          <div className="mt-2 text-xs tracking-[0.55em]">STUDIO</div>
        </div>
      ) : project.cover ? (
        <Image
          src={project.cover}
          alt=""
          width={800}
          height={400}
          sizes="(max-width: 640px) 100vw, (max-width: 1050px) 50vw, 525px"
          className="campus-photo"
        />
      ) : project.slug === "pharmacy-pos" ? (
        <div className="inventory">
          <strong>
            <PlusSquare size={20} /> Pharmacy POS
          </strong>
          <div>
            Batch inventory <span>FEFO</span>
          </div>
          <div>
            Batch 01 <b>Sell first</b>
          </div>
          <div>
            Batch 02 <b>In stock</b>
          </div>
        </div>
      ) : project.slug === "dukanlo" ? (
        <div className="receipt">
          <strong>
            <Printer size={19} /> Dukanlo
          </strong>
          <div>
            Sales receipt <span>PKR</span>
          </div>
          <div>
            Tea × 2 <span>480</span>
          </div>
          <div>
            Milk × 1 <span>220</span>
          </div>
          <div>
            Total <span>700</span>
          </div>
        </div>
      ) : project.logo ? (
        <Image
          src={project.logo}
          alt=""
          width={104}
          height={104}
          className="object-contain"
        />
      ) : (
        Icon && <Icon size={76} strokeWidth={1.35} />
      )}
    </div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <section id="projects" className="band">
      <SectionHeading
        index="01 / Portfolio"
        title="Selected projects"
        description="Products I built and platforms I helped improve. Open a project to see my role, the decisions I made and the tools I used."
      />
      <div className="work-grid">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 0.07}>
            <article id={project.slug} className="work-card">
              <Cover project={project} />
              <div className="flex flex-1 flex-col p-6">
                <p className="kicker">
                  {project.featured
                    ? "Android release"
                    : labels[project.status]}
                  {project.year && " / " + project.year}
                  {project.role && " · Team project"}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold leading-tight tracking-tight">
                  {project.name}
                </h3>
                <p className="mt-3 mb-7 text-[.96rem] leading-relaxed text-muted-foreground">
                  {project.tagline}
                </p>
                <ul className="chips mb-5">
                  {project.tech.slice(0, 3).map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm font-semibold">
                  <a
                    href={projectPath(project)}
                    aria-haspopup="dialog"
                    aria-label={`View details for ${project.name}`}
                    className="text-link"
                    onClick={(event) => {
                      if (
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey ||
                        event.button !== 0
                      )
                        return;
                      event.preventDefault();
                      event.currentTarget.focus({ preventScroll: true });
                      setSelected(project);
                    }}
                  >
                    View details <Plus size={16} />
                  </a>
                  {project.liveUrl && (
                    <a
                      className="text-link text-primary"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.featured ? "Download APK" : "Visit site"} for ${project.name}`}
                    >
                      {project.featured ? "Get APK" : "Visit site"}{" "}
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
