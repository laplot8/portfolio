import { ArrowUp, Heart } from "lucide-react";
import { nav, personal } from "@/lib/data";
import {
  InstagramIcon,
  GithubIcon,
  LinkedinIcon,
  FacebookIcon,
} from "@/components/icons/brand-icons";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="container-px mx-auto max-w-6xl py-10">
        {/* Back to top CTA */}
        <div className="mb-8 flex justify-center">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-2.5 font-mono text-xs text-muted-foreground transition-all duration-300 hover:border-primary hover:text-primary hover:-translate-y-0.5"
          >
            <ArrowUp
              size={14}
              className="transition-transform group-hover:-translate-y-0.5"
            />
            Back to Top
          </a>
        </div>

        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between border-b border-border pb-6">
          <a
            href="#top"
            className="font-heading text-xl font-bold text-foreground"
          >
            {personal.name}
            <span className="text-primary">.</span>
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={personal.instagram}
              aria-label="Instagram"
              className="text-muted-foreground hover:text-primary"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={personal.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <FacebookIcon size={17} />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between text-xs font-mono text-muted-foreground">
          <p suppressHydrationWarning>
            &copy; {new Date().getFullYear()} {personal.name} · Gujranwala, PK
          </p>
          <p className="flex items-center gap-1.5">
            Crafted with{" "}
            <Heart
              size={12}
              className="animate-heartbeat text-destructive fill-destructive"
            />{" "}
            by Umar Azam
          </p>
        </div>
      </div>
    </footer>
  );
}
