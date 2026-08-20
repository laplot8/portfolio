import { Mail, MapPin, Phone } from "lucide-react";

import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";

const links = [
  { label: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: personal.phone, href: `tel:${personal.phone}`, icon: Phone },
  {
    label: "linkedin.com/in/umar-azam",
    href: personal.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: `github.com/${personal.githubUsername}`,
    href: personal.github,
    icon: GithubIcon,
  },
];

export function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28"
    >
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading
          index="07 — Contact"
          title="Let&apos;s build something"
          description="Open to junior full-time roles and freelance/contract work — reach out directly or send a message."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={16} aria-hidden="true" />
              {personal.location}
            </div>

            <ul className="mt-6 space-y-4">
              {links.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 text-sm text-foreground/90 transition-all duration-200 hover:border-primary hover:text-primary hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5"
                  >
                    <Icon size={18} aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
