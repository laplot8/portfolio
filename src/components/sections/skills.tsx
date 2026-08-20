import {
  Smartphone,
  Globe,
  Server,
  Cpu,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";

const icons = [Smartphone, Globe, Server, Cpu, ShieldCheck, Wrench];

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading
          index="03 — ARTISTIC TECH MATRIX"
          title="Technologies & Engineering Tools"
          description="Categorized by practical implementation in active production builds."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={group.category} delay={i * 0.08} className="h-full">
                <TiltCard maxTilt={5} className="h-full rounded-3xl">
                  <div className="glow-card flex h-full flex-col rounded-3xl border border-border-strong bg-[#0c0c10] p-6 shadow-xl">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-primary">
                        <Icon size={18} />
                      </div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        {group.category}
                      </h3>
                    </div>

                    <ul className="mt-6 space-y-3.5 flex-1">
                      {group.items.map((skill, idx) => (
                        <li key={skill} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-foreground/90 font-medium">
                              {skill}
                            </span>
                            <span className="text-muted-foreground">
                              {idx % 2 === 0 ? "Production" : "Advanced"}
                            </span>
                          </div>
                          {/* Visual Indicator Meter */}
                          <div className="h-1 w-full rounded-full bg-surface-2 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                              style={{ width: `${85 - idx * 8}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-border pt-3 text-right">
                      <span className="font-mono text-[10px] text-muted-foreground uppercase">
                        {group.items.length} Tracked Competencies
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
