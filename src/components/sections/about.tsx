import { Code2, Rocket, Users, Zap } from "lucide-react";

import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const stats = [
  { icon: Rocket, value: "4+", label: "Projects Shipped" },
  { icon: Code2, value: "31+", label: "Skills & Tools" },
  { icon: Users, value: "3+", label: "Happy Clients" },
  { icon: Zap, value: "1+", label: "Year Experience" },
];

export function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-6xl py-20 md:py-28">
      <SectionHeading index="01 — About" title="Who I am" />

      {/* Stats row */}
      <Reveal>
        <div className="mb-14 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card group rounded-2xl p-5 text-center"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-border-strong text-primary transition-colors group-hover:border-primary group-hover:bg-primary/10">
                <stat.icon size={18} aria-hidden="true" />
              </div>
              <p className="mt-3 font-heading text-2xl font-bold text-foreground">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {personal.about.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="lg:col-span-4">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="font-mono text-xs tracking-wider text-primary">
              STRENGTHS
            </p>
            <ul className="mt-4 space-y-3">
              {personal.strengths.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-2 text-sm text-foreground/90"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>

            <div className="section-divider my-5" />

            <p className="font-mono text-xs tracking-wider text-primary">
              LANGUAGES
            </p>
            <ul className="mt-4 space-y-2">
              {personal.languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-foreground/90">{l.name}</span>
                  <span className="rounded-full border border-border-strong px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                    {l.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
