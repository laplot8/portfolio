import Image from "next/image";
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { personal } from "@/lib/data";
import { TiltCard } from "../tilt-card";
import {
  InstagramIcon,
  GithubIcon,
  LinkedinIcon,
  FacebookIcon,
} from "../icons/brand-icons";

export function Hero() {
  return (
    <section id="top" className="intro">
      <div className="hero-grid">
        <div className="hero-copy">
          <a className="studio" href={personal.companyUrl}>
            <Image src="/hantalyze.png" alt="" width={26} height={26} />
            {personal.company} <ArrowUpRight size={15} />
          </a>
          <h1>
            Umar{" "}
            <span>
              Azam
              <svg viewBox="0 0 250 19" aria-hidden="true">
                <path
                  d="M3 15Q98 -4 246 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <b>.</b>
          </h1>
          <p className="byline">{personal.role}</p>
          <p className="specialty">{personal.tagline}</p>
          <p className="hero-summary hero-fade-up">
            I lead product at Hantalyze and build software for everyday work,
            from pharmacy checkouts to university websites and emergency blood
            requests.
          </p>
          <div className="hero-fade-up hero-fade-up-delay flex flex-wrap gap-3">
            <a className="action" href="#projects">
              Explore work <ArrowDown size={17} />
            </a>
            <a className="action outline-action" href="#contact">
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="hero-social">
            <a href={personal.github} aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href={personal.linkedin} aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a href={personal.facebook} aria-label="Facebook">
              <FacebookIcon size={20} />
            </a>
            <a href={personal.instagram} aria-label="Instagram">
              <InstagramIcon size={20} />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="Email Umar">
              <Mail size={20} />
            </a>
          </div>
        </div>
        <figure className="hero-reveal">
          <TiltCard maxTilt={5} glare={false} className="portrait">
            <Image
              src="/profile.jpg"
              alt={personal.name}
              fill
              sizes="(max-width: 767px) 265px, 365px"
              className="object-cover"
              preload
            />
          </TiltCard>
          <figcaption>
            <MapPin size={15} />
            {personal.location} · {personal.timezone}
          </figcaption>
        </figure>
      </div>
      <div className="now">
        <span className="kicker">
          <i /> Product updates
        </span>
        <a href="#pharmacy-pos">
          Pharmacy POS &amp; SaaS <small>Production phase</small>
          <ArrowUpRight size={17} />
        </a>
        <a href="#dukanlo">
          Dukanlo <small>Launch ready</small>
          <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
