import { ArrowUp, Heart, Mail } from "lucide-react";

import { nav, personal } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";

const socials = [
  { label: "Email", href: `mailto:${personal.email}`, icon: Mail },
  { label: "LinkedIn", href: personal.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: personal.github, icon: GithubIcon },
];

export function Footer() {
  return (
    <footer className="relative">
      <div className="section-divider" />
      <div className="container-px mx-auto max-w-6xl py-12">
        {/* Back to top CTA */}
        <div className="mb-10 flex justify-center">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong px-5 py-2.5 text-sm text-muted-foreground transition-all duration-200 hover:border-primary hover:text-primary hover:-translate-y-0.5"
          >
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
            Back to top
          </a>
        </div>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <a href="#top" className="font-heading text-lg font-semibold">
            {personal.name}<span className="text-primary">.</span>
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-200 hover:border-primary hover:text-primary hover:-translate-y-0.5"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
          <p className="font-mono text-xs text-muted-foreground/70">
            &copy; {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1 font-mono text-xs text-muted-foreground/70">
            Built with <Heart size={11} className="text-destructive" /> using Next.js, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
