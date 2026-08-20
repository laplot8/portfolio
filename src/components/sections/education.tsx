import { GraduationCap, ShieldCheck, Award } from "lucide-react";

import { certifications, education } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

export function Education() {
  return (
    <section
      id="education"
      className="py-20 md:py-28"
    >
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading index="06 — Education" title="Education & certifications" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="h-full lg:col-span-5">
            <TiltCard maxTilt={5} className="h-full rounded-2xl">
              <div className="glow-card flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-strong bg-surface-2 text-primary">
                  <GraduationCap size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {education.school}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 self-start rounded-full border border-border-strong bg-surface-2 px-3 py-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                  </span>
                  <span className="font-mono text-xs text-primary">
                    {education.period}
                  </span>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1} className="h-full lg:col-span-7">
            <TiltCard maxTilt={4} className="h-full rounded-2xl">
              <div className="glow-card h-full rounded-2xl border border-border bg-surface p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-strong bg-surface-2 text-primary">
                    <ShieldCheck size={22} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">
                      Certifications
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {certifications.length} verified credentials
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-0 divide-y divide-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <span className="flex min-w-0 items-center gap-2 text-foreground/85">
                        <Award size={13} className="shrink-0 text-primary/50" />
                        <span className="truncate">{cert.name}</span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-border-strong px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                        {cert.issuer} · {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
