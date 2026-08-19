import { skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { TiltCard } from "@/components/tilt-card";

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-border bg-surface/40 py-20 md:py-28"
    >
      <div className="container-px mx-auto max-w-6xl">
        <SectionHeading
          index="02 — Skills"
          title="Tech I build with"
          description="Grouped by where it's actually used, not a flat tag cloud."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={(i % 3) * 0.08} className="h-full">
              <TiltCard maxTilt={6} className="h-full rounded-2xl">
                <div className="glass h-full rounded-2xl p-6">
                  <h3 className="font-heading text-base font-semibold">
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Badge key={skill}>{skill}</Badge>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
