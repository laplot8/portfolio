"use client";

import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ContactForm } from "@/components/contact-form";
import { GithubIcon, LinkedinIcon, FacebookIcon } from "@/components/icons/brand-icons";

const links = [
  { label: personal.email, href: `mailto:${personal.email}`, icon: Mail },
  { label: personal.phone, href: `tel:${personal.phone}`, icon: Phone },
  {
    label: "linkedin.com/in/umarazamdev",
    href: personal.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "facebook.com/umarazamdev",
    href: personal.facebook,
    icon: FacebookIcon,
  },
  {
    label: `github.com/${personal.githubUsername}`,
    href: personal.github,
    icon: GithubIcon,
  },
];

export function Contact() {
  const handleTalkClick = () => {
    const nameField = document.getElementById(
      "name"
    ) as HTMLInputElement | null;
    if (nameField) {
      nameField.scrollIntoView({ behavior: "smooth", block: "center" });
      window.setTimeout(() => nameField.focus({ preventScroll: true }), 600);
    }
  };

  return (
    <section id="contact" className="py-10 md:py-14">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl pt-6 md:pt-9">
        <SectionHeading
          index="05 — INITIATE CONTACT"
          title="Let's Build Something Great"
          description="Available for junior full-time positions, contract builds, and mobile engineering consulting."
        />

        {/* Master Unified Contact Container Box */}
        <Reveal>
          <div className="mt-6 rounded-3xl border border-border-strong bg-surface p-5 sm:p-8 shadow-2xl backdrop-blur-xl">
            {/* Kinetic Editorial Statement */}
            <h2
              role="button"
              tabIndex={0}
              onClick={handleTalkClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleTalkClick();
                }
              }}
              className="gradient-text cursor-pointer font-heading text-3xl font-extrabold tracking-tight transition-opacity hover:opacity-80 sm:text-5xl lg:text-6xl leading-[1.08] mb-8"
            >
              HAVE A PRODUCT IN MIND? LET&apos;S TALK.
            </h2>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
              {/* Left Column: Location & Direct Channels */}
              <div className="lg:col-span-5 space-y-3">
                <div className="rounded-2xl border border-border bg-slate-50 p-4">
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

                <div className="space-y-2.5">
                  <p className="font-mono text-xs tracking-wider text-muted-foreground uppercase px-1">
                    Direct Contact Channels
                  </p>
                  {links.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-xl border border-border bg-slate-50 px-4 py-3.5 text-sm text-foreground/90 transition-all duration-300 hover:border-primary hover:text-primary hover:bg-slate-100"
                    >
                      <div className="flex min-w-0 items-center gap-3">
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
