import { Briefcase } from "lucide-react";

import { experience } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-28"
    >
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading index="04 — Experience" title="Where I've worked" />

        <div className="space-y-6">
          {experience.map((exp) => (
            <Reveal key={exp.role}>
              <TiltCard maxTilt={3} className="rounded-2xl">
                <div className="glow-card grid grid-cols-1 gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 md:grid-cols-12">
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-surface-2 text-primary">
                        <Briefcase size={16} aria-hidden="true" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          {exp.current ? (
                            <span className="relative flex h-2 w-2">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                            </span>
                          ) : null}
                          <span className="font-mono text-xs text-muted-foreground">
                            {exp.period}
                          </span>
                        </div>
                      </div>
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-semibold">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {exp.org} — {exp.location}
                    </p>
                  </div>

                  <ul className="space-y-3 md:col-span-8">
                    {exp.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-sm leading-relaxed text-foreground/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
