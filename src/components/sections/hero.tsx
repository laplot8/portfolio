"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles, Terminal } from "lucide-react";

import { personal, skillGroups } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { TiltCard } from "@/components/tilt-card";

const techStrip = Array.from(
  new Set(skillGroups.flatMap((g) => g.items))
).slice(0, 16);

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
    >
      {/* Subtle Background Glows */}
      <div
        className="pointer-events-none absolute top-10 right-0 -z-10 h-[500px] w-[500px] rounded-full opacity-15 blur-[120px]"
        style={{ background: "var(--primary)" }}
      />
      <div
        className="pointer-events-none absolute top-1/2 left-[-100px] -z-10 h-[400px] w-[400px] rounded-full opacity-10 blur-[100px]"
        style={{ background: "var(--secondary)" }}
      />

      <div className="container-px mx-auto max-w-6xl">
        {/* Availability / Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 rounded-full border border-border-strong bg-surface px-4 py-1.5"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {personal.availability}
          </span>
        </motion.div>

        {/* Main Kinetic Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl leading-[1.05]"
        >
          I BUILD <span className="gradient-text">DIGITAL PRODUCTS</span> THAT PEOPLE ACTUALLY USE.
        </motion.h1>

        {/* Subtitle & Portrait Grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {personal.subtagline}
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap gap-4">
              <Magnetic strength={0.25}>
                <Button asChild size="lg" className="rounded-full px-8">
                  <a href="#projects">
                    View Flagship Projects
                    <ArrowUpRight size={18} />
                  </a>
                </Button>
              </Magnetic>

              <Magnetic strength={0.25}>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8">
                  <a href={personal.resumeUrl} download>
                    Download Resume
                    <Download size={18} />
                  </a>
                </Button>
              </Magnetic>
            </div>

            {/* Stat Counters Row */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
              {personal.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-3xl font-extrabold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Profile Photo Presentation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={8} className="mx-auto aspect-4/5 w-full max-w-sm rounded-3xl">
              <div className="glow-card relative h-full w-full overflow-hidden rounded-3xl border border-border-strong bg-surface">
                <Image
                  src="/profile.png"
                  alt={`${personal.name} — Full-Stack & React Native Mobile Developer in Gujranwala, Pakistan`}
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 384px, 90vw"
                  priority
                  quality={80}
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />

                {/* Floating Info Badges */}
                <div className="absolute top-4 left-4 rounded-xl border border-border bg-[#0d0d12]/80 px-3 py-1.5 backdrop-blur-md">
                  <span className="flex items-center gap-1.5 font-mono text-xs text-secondary font-medium">
                    <Terminal size={12} /> React Native Engineer
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-border bg-[#0d0d12]/90 p-3 backdrop-blur-md">
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {personal.name}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {personal.location}
                    </p>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-xs text-primary">
                    <Sparkles size={13} /> PKT (UTC+5)
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* Kinetic Marquee */}
      <div className="marquee-mask relative mt-12 border-y border-border py-4">
        <div className="animate-marquee flex w-max gap-8">
          {[...techStrip, ...techStrip].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="flex items-center gap-8 font-mono text-xs tracking-wider text-muted-foreground uppercase"
            >
              <span>{tech}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-primary/40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
