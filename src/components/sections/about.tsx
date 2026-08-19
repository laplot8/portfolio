import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section id="about" className="container-px mx-auto max-w-6xl py-20 md:py-28">
      <SectionHeading index="01 — About" title="Who I am" />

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
                  <span className="h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {s}
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-xs tracking-wider text-primary">
              LANGUAGES
            </p>
            <ul className="mt-4 space-y-2">
              {personal.languages.map((l) => (
                <li
                  key={l.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-foreground/90">{l.name}</span>
                  <span className="text-muted-foreground">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
