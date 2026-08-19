import { GraduationCap, ShieldCheck } from "lucide-react";

import { certifications, education } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-border bg-surface/40 py-20 md:py-28"
    >
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading index="06 — Education" title="Education & certifications" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="h-full lg:col-span-5">
            <TiltCard maxTilt={5} className="h-full rounded-2xl">
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-strong text-primary">
                  <GraduationCap size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {education.school}
                </p>
                <p className="mt-4 font-mono text-xs text-primary">
                  {education.period}
                </p>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal delay={0.1} className="h-full lg:col-span-7">
            <TiltCard maxTilt={4} className="h-full rounded-2xl">
              <div className="h-full rounded-2xl border border-border bg-surface p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-strong text-primary">
                  <ShieldCheck size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">
                  Certifications
                </h3>
                <ul className="mt-4 divide-y divide-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
                    >
                      <span className="text-foreground/85">{cert.name}</span>
                      <span className="whitespace-nowrap font-mono text-xs text-muted-foreground">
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
