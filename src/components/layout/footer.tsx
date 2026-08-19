import { Mail } from "lucide-react";

import { nav, personal } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand-icons";

const socials = [
  { label: "Email", href: `mailto:${personal.email}`, icon: Mail },
  { label: "LinkedIn", href: personal.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: personal.github, icon: GithubIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-px mx-auto max-w-6xl py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <a href="#top" className="font-heading text-lg font-semibold">
            {personal.name}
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-xs text-muted-foreground/70 sm:text-left">
          © {new Date().getFullYear()} {personal.name}. Built with Next.js,
          Tailwind CSS, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}
