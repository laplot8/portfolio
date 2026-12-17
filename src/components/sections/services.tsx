import { Route, Smartphone, Globe, Server } from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "../section-heading";
import { Reveal } from "../reveal";

const icons = [Route, Smartphone, Globe, Server];

export function Services() {
  return (
    <section id="services" className="band">
      <SectionHeading
        index="03 / Services"
        title="What we can build together"
      />
      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={service.title} delay={(i % 2) * 0.07}>
              <div className="panel flex h-full items-start gap-5">
                <Icon className="mt-1 shrink-0 text-primary" size={25} />
                <div>
                  <h3 className="font-heading text-xl font-bold">
                    {service.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
