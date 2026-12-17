import Image from "next/image";
import { ArrowUpRight, Download, GraduationCap, Award } from "lucide-react";
import { personal, experience, education, certifications } from "@/lib/data";
import { SectionHeading } from "../section-heading";

export function About() {
  return (
    <section className="band" id="about">
      <SectionHeading index="02 / About me" title="Product & engineering" />
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="space-y-6">
          <p className="text-lg leading-relaxed">
            I’m Umar, Co-Founder &amp; Product Lead at Hantalyze. I work with teams to plan products, design how people use them and build the software behind each release.
          </p>
          <a className="company panel" href={personal.companyUrl}>
            <span className="flex items-center gap-3 font-heading text-2xl font-bold">
              <Image src="/hantalyze.png" width={36} height={36} alt="" />
              Hantalyze
              <ArrowUpRight className="ml-auto" />
            </span>
            <strong className="my-4 block text-xl">{personal.motto}</strong>
            <span className="text-muted-foreground">
              We build mobile products, web platforms, custom business software
              and AI automations.
            </span>
          </a>
          <a
            className="text-link font-semibold text-primary"
            download
            href={personal.resumeUrl}
          >
            Download profile (PDF)
            <Download size={17} />
          </a>
        </div>
        <div>
          <h3 className="kicker mb-6">Experience</h3>
          {experience.map((job) => (
            <div key={job.org} className="timeline">
              <div className="mb-1 font-mono text-xs text-primary">
                {job.period}
              </div>
              <h4 className="font-heading text-xl font-bold">{job.role}</h4>
              <p className="mt-1 text-sm">
                {job.org} · {job.location}
              </p>
              <p className="mt-3 text-[.95rem] leading-relaxed text-muted-foreground">
                {job.points.join(" ")}
              </p>
            </div>
          ))}
          <h3 className="flex items-center gap-2 font-bold">
            <GraduationCap className="text-primary" />
            {education.degree}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {education.school}
          </p>
        </div>
      </div>
      <h3 className="mt-14 mb-5 flex items-center gap-3 font-heading text-2xl font-semibold">
        <Award className="text-primary" />
        Achievements &amp; certifications
      </h3>
      <div className="grid gap-x-8 sm:grid-cols-2">
        {certifications.map((c) => (
          <div key={c.name} className="border-t py-4">
            <p className="font-semibold">{c.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {c.issuer} · {c.year}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
