import {
  Blocks,
  Server,
  Smartphone,
  Sparkles,
} from "lucide-react";

import { services } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

const icons = [Smartphone, Blocks, Server, Sparkles];

export function Services() {
  return (
    <section id="services" className="container-px mx-auto max-w-6xl py-20 md:py-28">
      <SectionHeading
        index="05 — Services"
        title="What I can build for you"
        description="For teams and clients hiring for a specific build, not just a role."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {services.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={service.title} delay={(i % 2) * 0.1} className="h-full">
              <TiltCard maxTilt={6} className="h-full rounded-2xl">
                <div className="h-full rounded-2xl border border-border bg-surface p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-strong text-primary">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-xs text-muted-foreground/80"
                      >
                        #{tag.replace(/\s+/g, "").toLowerCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
