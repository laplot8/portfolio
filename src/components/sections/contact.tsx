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
    <section id="contact" className="py-16 md:py-20">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-10 md:pt-14">
        <SectionHeading
          index="05 — INITIATE CONTACT"
          title="Let's Build Something Great"
          description="Available for junior full-time positions, contract builds, and mobile engineering consulting."
        />

        {/* Master Unified Contact Container Box */}
        <Reveal>
          <div className="mt-8 rounded-3xl border border-border-strong bg-[#0f0f16]/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl">
            {/* Kinetic Editorial Statement */}
            <h2 className="gradient-text font-heading text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.08] mb-8">
              HAVE A PRODUCT IN MIND? LET&apos;S TALK.
            </h2>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
              {/* Left Column: Location & Direct Channels */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
                <div className="rounded-2xl border border-border bg-[#14141e] p-5">
                  <div className="flex items-center gap-2 font-mono text-xs text-primary uppercase">
                    <MapPin size={14} /> Location & Timezone
                  </div>
                  <p className="mt-2 text-base font-semibold text-foreground">
                    {personal.location}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">
                    Current Timezone: {personal.timezone}
                  </p>
                </div>

                <div className="space-y-2.5 flex-1 flex flex-col justify-end">
                  <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase px-1">
                    Direct Contact Channels
                  </p>
                  {links.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-xl border border-border bg-[#14141e] px-4 py-3.5 text-sm text-foreground/90 transition-all duration-300 hover:border-primary hover:text-primary hover:bg-[#181824]"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={16} className="text-primary shrink-0" />
                        <span className="font-mono text-xs sm:text-sm truncate">{label}</span>
                      </div>
                      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
