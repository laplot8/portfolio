import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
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
    <section id="contact" className="py-24 md:py-32">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-20 md:pt-28">
        <SectionHeading
          index="05 — INITIATE CONTACT"
          title="Let's Build Something Great"
          description="Available for junior full-time positions, contract builds, and mobile engineering consulting."
        />

        {/* Large Kinetic Editorial Statement */}
        <Reveal>
          <h2 className="gradient-text font-heading text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.08] mb-12">
            HAVE A PRODUCT IN MIND? LET&apos;S TALK.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details & Social Links */}
          <Reveal className="lg:col-span-6">
            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-2 font-mono text-xs text-primary uppercase">
                  <MapPin size={14} /> Location & Timezone
                </div>
                <p className="mt-2 text-base font-semibold text-foreground">
                  {personal.location}
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  Current Timezone: {personal.timezone}
                </p>
              </div>

              <ul className="space-y-3">
                {links.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-2xl border border-border bg-[#0c0c10] px-5 py-4 text-sm text-foreground/90 transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={18} />
                        <span className="font-mono text-xs sm:text-sm">{label}</span>
                      </div>
                      <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
