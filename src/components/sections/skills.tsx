import { skillGroups } from "@/lib/data";
import { SectionHeading } from "../section-heading";
import {
  Smartphone,
  CodeXml,
  Database,
  Terminal,
  BrainCircuit,
  Workflow,
} from "lucide-react";
const icons = [Smartphone, CodeXml, Database, Terminal, BrainCircuit, Workflow];
export function Skills() {
  return (
    <section id="skills" className="band">
      <SectionHeading
        index="04 / Technology"
        title="Engineering stack"
        description="I use React Native for mobile and React, Next.js and Node.js for the web. I work with CLI agents and language models to research technical decisions, prototype features, debug code and write tests."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[i];
          return (
            <div key={group.category} className="panel">
              <Icon className="mb-4 text-primary" />
              <h3 className="font-heading text-xl font-bold">
                {group.category}
              </h3>
              <ul className="chips mt-4">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
