import { GraduationCap, Briefcase, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { personal, education, experience, certifications } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading
          index="02 — NARRATIVE & BACKGROUND"
          title="Education, Internship & Strengths"
          description="A complete editorial view of who I am, where I work, and how I build software."
        />

        {/* BENTO GRID COMPOSITION */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Internship & Work Experience (Top Left - 7 cols) */}
          <Reveal className="lg:col-span-7">
            <TiltCard maxTilt={4} className="h-full rounded-3xl">
              <div className="glow-card flex h-full flex-col rounded-3xl border border-border-strong bg-[#0c0c10] p-7 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                    <Briefcase size={20} />
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 font-mono text-xs text-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-success animate-ping" />
                    ACTIVE INTERNSHIP
                  </span>
                </div>

                <div className="mt-6">
                  <span className="font-mono text-xs text-muted-foreground">
                    {experience[0].period} · {experience[0].location}
                  </span>
                  <h3 className="mt-1 font-heading text-2xl font-bold text-foreground">
                    {experience[0].role}
                  </h3>
                  <p className="font-mono text-sm text-primary">
                    {experience[0].org}
                  </p>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-muted-foreground leading-relaxed">
                  {experience[0].points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>

          {/* Card 2: Degree & CS Education (Top Right - 5 cols) */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <TiltCard maxTilt={4} className="h-full rounded-3xl">
              <div className="glow-card flex h-full flex-col rounded-3xl border border-border-strong bg-[#0c0c10] p-7 shadow-xl">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-secondary">
                  <GraduationCap size={20} />
                </div>

                <div className="mt-6">
                  <span className="font-mono text-xs text-secondary font-medium">
                    ACADEMIC ENROLLMENT
                  </span>
                  <h3 className="mt-1 font-heading text-xl font-bold text-foreground">
                    {education.degree}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {education.school}
                  </p>
                </div>

                <div className="mt-6 rounded-2xl border border-border bg-surface p-4">
                  <p className="font-mono text-xs text-primary">
                    {education.period}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Focusing on Data Structures, Algorithms, Mobile Architecture, & Software Engineering principles.
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Card 3: Core Strengths (Bottom Left - 5 cols) */}
          <Reveal delay={0.2} className="lg:col-span-5">
            <TiltCard maxTilt={4} className="h-full rounded-3xl">
              <div className="glow-card flex h-full flex-col rounded-3xl border border-border-strong bg-[#0c0c10] p-7 shadow-xl">
                <div className="flex items-center gap-2 font-mono text-xs text-primary uppercase tracking-wider">
                  <Sparkles size={14} /> Core Strengths
                </div>

                <ul className="mt-6 space-y-3">
                  {personal.strengths.map((s) => (
                    <li
                      key={s}
                      className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground"
                    >
                      <span>{s}</span>
                      <CheckCircle2 size={16} className="text-primary" />
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard>
          </Reveal>

          {/* Card 4: Verified Certifications (Bottom Right - 7 cols) */}
          <Reveal delay={0.3} className="lg:col-span-7">
            <TiltCard maxTilt={4} className="h-full rounded-3xl">
              <div className="glow-card flex h-full flex-col rounded-3xl border border-border-strong bg-[#0c0c10] p-7 shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs text-primary uppercase tracking-wider">
                    <Award size={14} /> Verified Credentials & Training
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {certifications.length} Certifications
                  </span>
                </div>

                <ul className="mt-6 divide-y divide-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.name}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="truncate text-foreground/90 font-medium">
                        {cert.name}
                      </span>
                      <span className="shrink-0 rounded-full border border-border bg-surface px-3 py-0.5 font-mono text-xs text-muted-foreground">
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
