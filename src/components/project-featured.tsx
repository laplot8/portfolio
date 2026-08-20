import { ArrowUpRight, Lock, Star } from "lucide-react";

import type { Project } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

export function ProjectFeatured({ project }: { project: Project }) {
  return (
    <Reveal>
      <TiltCard maxTilt={2.5} className="rounded-3xl">
      <div className="glow-card overflow-hidden rounded-3xl border border-border-strong bg-surface">
        <div className="border-b border-border bg-surface-2/60 px-6 py-4 sm:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-primary">
              <Star size={12} className="fill-primary" />
              FEATURED PROJECT
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {project.year}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="font-heading text-2xl font-semibold sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-2 text-base text-muted-foreground">
              {project.tagline}
            </p>

            <p className="mt-6 leading-relaxed text-foreground/85">
              {project.description}
            </p>

            {project.problem ? (
              <div className="mt-6 rounded-xl border border-border bg-surface-2/30 p-5">
                <h4 className="font-mono text-xs tracking-wider text-primary">
                  WHY THIS APPROACH
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.problem}
                </p>
              </div>
            ) : null}

            {project.contribution ? (
              <div className="mt-4 rounded-xl border border-border bg-surface-2/30 p-5">
                <h4 className="font-mono text-xs tracking-wider text-primary">
                  MY CONTRIBUTION
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.contribution}
                </p>
              </div>
            ) : null}

            {project.challenges ? (
              <div className="mt-6">
                <h4 className="font-mono text-xs tracking-wider text-primary">
                  KEY CHALLENGES
                </h4>
                <ul className="mt-3 space-y-2">
                  {project.challenges.map((c) => (
                    <li
                      key={c}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface-2/50 p-6">
              <h4 className="font-mono text-xs tracking-wider text-primary">
                KEY FEATURES
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="section-divider my-5" />

              <h4 className="font-mono text-xs tracking-wider text-primary">
                STACK
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <Badge key={t} variant="primary">
                    {t}
                  </Badge>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3">
                {project.liveUrl ? (
                  <Button asChild>
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Download APK
                      <ArrowUpRight size={16} />
                    </a>
                  </Button>
                ) : null}
                {project.repoPrivate ? (
                  <span className="inline-flex items-center justify-center gap-2 rounded-full border border-border-strong px-6 py-2.5 font-mono text-xs text-muted-foreground">
                    <Lock size={13} />
                    Source private — ask for a walkthrough
                  </span>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
      </TiltCard>
    </Reveal>
  );
}
