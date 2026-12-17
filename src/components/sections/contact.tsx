import Image from "next/image";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  FacebookIcon,
} from "../icons/brand-icons";
import { personal } from "@/lib/data";
import { ContactForm } from "../contact-form";
import { SectionHeading } from "../section-heading";

const profiles = [
  {
    href: personal.linkedin,
    icon: LinkedinIcon,
    tone: "text-[#0966ae] bg-[#e9f4ff]",
  },
  {
    href: personal.facebook,
    icon: FacebookIcon,
    tone: "text-[#1666df] bg-[#ecf2ff]",
  },
  {
    href: personal.github,
    icon: GithubIcon,
    tone: "text-[#20252b] bg-[#f0f1f2]",
  },
  {
    href: personal.instagram,
    icon: InstagramIcon,
    tone: "text-[#bb2863] bg-[#fff0f5]",
  },
  { href: personal.companyUrl, icon: null, tone: "bg-[#eef6ff]" },
];

export function Contact() {
  return (
    <section id="contact" className="band grid gap-8 md:grid-cols-2">
      <div>
        <SectionHeading
          index="05 / Contact"
          title="What are you building?"
          description="I’m open to product collaborations, technical discussions and engineering opportunities. Tell me what you’re working on."
        />
        <a
          className="text-link text-lg sm:text-xl font-bold text-primary"
          href={`mailto:${personal.email}`}
        >
          <Mail size={21} aria-hidden="true" />
          {personal.email}
        </a>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin size={16} aria-hidden="true" />
          {personal.location} · {personal.timezone}
        </p>
        <ul className="mt-6 max-w-md divide-y rounded-2xl border bg-white shadow-sm">
          {profiles.map(({ href, icon: Icon, tone }) => (
            <li key={href}>
              <a
                className="group flex min-h-14 items-center gap-2 px-3 py-2 text-sm font-semibold transition-colors hover:bg-orange-50 focus-visible:bg-orange-50 sm:gap-3 sm:px-4 sm:text-[15px] rounded-xl"
                href={href}
                rel="me"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-xl ${tone}`}
                >
                  {Icon ? (
                    <Icon size={20} />
                  ) : (
                    <Image src="/hantalyze.png" alt="" width={24} height={24} />
                  )}
                </span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {href.replace("https://", "").replace(/^www\./, "")}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  size={17}
                  className="ml-auto shrink-0 text-muted-foreground transition-transform group-hover:text-primary motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}
