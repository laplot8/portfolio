import {
  Smartphone,
  Globe,
  Server,
  Brain,
  TestTube2,
  Wrench,
} from "lucide-react";

import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/tilt-card";

const categoryIcons = [Smartphone, Globe, Server, Brain, TestTube2, Wrench];

export function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-28"
    >
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading
          index="02 — Skills"
          title="Tech I build with"
          description="Grouped by where it's actually used, not a flat tag cloud."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = categoryIcons[i % categoryIcons.length];
            return (
              <Reveal key={group.category} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard maxTilt={6} className="h-full rounded-2xl">
                  <div className="glass glow-card h-full rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-surface text-primary">
                        <Icon size={16} aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-base font-semibold">
                        {group.category}
                      </h3>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                      ))}
                    </div>
                    <div className="mt-4 text-right">
                      <span className="font-mono text-xs text-muted-foreground/50">
                        {group.items.length} skills
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
