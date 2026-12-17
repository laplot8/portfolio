import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectDetails } from "@/components/project-details";
import { projects, personal } from "@/lib/data";
import { projectGraph, projectPath } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await getProject(props);
  const title = `${p.name} | ${personal.name}`;
  const description = p.tagline;
  const url = projectPath(p);
  const images = [
    { url: `${url}/share`, width: 1200, height: 630, alt: title },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images,
      siteName: personal.name,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto w-full max-w-3xl px-5 py-8 sm:py-12"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectGraph(project)).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <nav className="flex items-center justify-between gap-3 text-sm font-semibold">
        <Link className="text-link" href={`/#${project.slug}`}>
          <ArrowLeft size={17} />
          All projects
        </Link>
        <Link className="text-link text-primary" href="/#contact">
          Contact {personal.name}
        </Link>
      </nav>
      <article className="my-10">
        <p className="kicker">
          {personal.name} /{" "}
          {project.role
            ? "Team project"
            : project.status === "demo"
              ? "Interactive demo"
              : project.status === "concept"
                ? "Concept"
                : "Project"}
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          {project.name}
        </h1>
        <p className="my-6 text-xl leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>
        {project.cover && (
          <Image
            src={project.cover}
            alt=""
            width={800}
            height={400}
            sizes="(max-width:768px) 95vw,728px"
            className="mb-6 h-64 w-full rounded-3xl object-cover"
            preload
          />
        )}
        <div className="rounded-3xl border bg-white p-6 sm:p-9">
          <ProjectDetails project={project} />
        </div>
      </article>
      <Link
        className="text-link font-semibold text-primary"
        href={projectPath(next)}
      >
        Next project · {next.name}
        <ArrowRight size={18} />
      </Link>
    </main>
  );
}
