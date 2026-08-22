import { ArrowUpRight, Smartphone, Globe, Server, Bot } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const serviceIcons = [Smartphone, Globe, Server, Bot];

export function Services() {
  return (
    <section id="services" className="py-10 md:py-14">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-6 md:pt-9">
        <SectionHeading
          index="04 — WHAT I BUILD"
          title="Services & Capabilities"
          description="Tailored engineering services for startups, agencies, and contract projects."
        />

        <div className="space-y-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[i % serviceIcons.length];
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                  <div className="group relative overflow-hidden rounded-3xl border border-border bg-surface p-4 sm:p-5 transition-all duration-300 hover:border-primary hover:bg-slate-100/80 shadow-md">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start gap-4 sm:items-center">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface text-primary transition-colors group-hover:border-primary group-hover:bg-primary/10">
                        <Icon size={22} />
                      </div>
                      <div>
                        <span className="font-mono text-xs text-primary font-medium">
                          0{i + 1}
                        </span>
                        <h3 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className="max-w-md text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary">
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
