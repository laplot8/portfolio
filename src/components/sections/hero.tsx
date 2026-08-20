"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";

import { personal, skillGroups } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { TiltCard } from "@/components/tilt-card";

const techStrip = Array.from(
  new Set(skillGroups.flatMap((g) => g.items))
).slice(0, 14);

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
    >
      {/* Grid background */}
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_70%)]" />

      {/* Floating gradient orbs for depth */}
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-96 w-96 rounded-full opacity-20 blur-3xl animate-pulse-glow"
        style={{ background: "var(--primary)" }}
      />
      <div
        className="pointer-events-none absolute top-1/3 left-[-8%] -z-10 h-72 w-72 rounded-full opacity-10 blur-3xl animate-float"
        style={{ background: "var(--secondary)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-64 w-64 rounded-full opacity-10 blur-3xl animate-pulse-glow"
        style={{ background: "var(--primary)", animationDelay: "1.5s" }}
      />

      <div className="container-px mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {personal.availability}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="gradient-text mt-6 font-heading text-4xl font-bold leading-[1.08] text-balance sm:text-5xl lg:text-6xl"
            >
              {personal.tagline}
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              {personal.subtagline}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <a href="#projects">
                  View Projects
                  <ArrowUpRight size={18} />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={personal.resumeUrl} download>
                  Download Resume
                  <Download size={18} />
                </a>
              </Button>
            </motion.div>

            {/* Quick stats strip */}
            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap gap-6 border-t border-border pt-6"
            >
              {[
                { value: "4+", label: "Projects Shipped" },
                { value: "6+", label: "Tech Stacks" },
                { value: "1+", label: "Year Coding" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="font-heading text-2xl font-bold text-primary">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div variants={item} className="lg:col-span-5">
            <TiltCard
              maxTilt={10}
              className="mx-auto aspect-4/5 w-full max-w-sm rounded-3xl"
            >
              <div className="absolute inset-0 overflow-hidden rounded-3xl border border-border-strong">
                <Image
                  src="/profile.png"
                  alt={personal.name}
                  fill
                  sizes="(min-width: 1024px) 24rem, 90vw"
                  priority
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
              </div>
              {/* Decorative corner accent */}
              <div className="absolute -top-2 -right-2 h-16 w-16 rounded-full bg-primary/20 blur-xl" />
              <div className="glass absolute -bottom-4 -left-4 rounded-xl px-4 py-2 font-mono text-xs text-primary shadow-lg">
                <Sparkles size={12} className="mr-1.5 inline text-primary" />
                {personal.location}
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced tech marquee */}
      <div className="marquee-mask relative mt-20 border-y border-border py-5">
        <div className="animate-marquee flex w-max gap-10">
          {[...techStrip, ...techStrip].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-10 font-mono text-sm text-muted-foreground/70"
            >
              {tech}
              <span className="inline-block h-1 w-1 rounded-full bg-primary/50" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
