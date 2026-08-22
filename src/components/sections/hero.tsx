"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

import { personal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { TiltCard } from "@/components/tilt-card";

const ROTATING_PHRASES = [
  "Hello, I'm Umar Azam",
  "Digital product builder",
  "Full-Stack Developer",
  "React Native Developer",
  "Mobile App Engineer",
  "AI-Native Engineer",
];

function useTypewriter(phrases: string[]) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length];
    const delay =
      !isDeleting && text === current ? 1500 : isDeleting ? 28 : 55;

    const timeout = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      } else {
        setText(
          isDeleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex, phrases]);

  return text;
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const typed = useTypewriter(ROTATING_PHRASES);
  const headlineText = shouldReduceMotion ? ROTATING_PHRASES[1] : typed;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20 pb-6 md:pt-20 md:pb-6"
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

      <div className="container-px mx-auto flex w-full max-w-6xl flex-1 flex-col justify-start pt-2">
        {/* Availability / Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface px-3.5 py-1"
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
          className="mt-5 font-heading text-2xl font-extrabold tracking-tight text-foreground whitespace-nowrap sm:text-5xl lg:text-7xl leading-[1.05]"
        >
          <span className="gradient-text">{headlineText}</span>
          <span
            className="type-caret ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.1em] bg-primary"
            aria-hidden="true"
          />
        </motion.h1>

        {/* Subtitle & Portrait Grid */}
        <div className="mt-4 grid flex-1 grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {personal.subtagline}
            </p>

            {/* CTAs */}
            <div className="mt-4 flex flex-wrap gap-4">
              <Magnetic strength={0.25} className="flex-1">
                <Button asChild size="lg" className="w-full justify-center rounded-full px-8">
                  <a href="#projects">
                    View Flagship Projects
                    <ArrowUpRight size={18} />
                  </a>
                </Button>
              </Magnetic>

              <Magnetic strength={0.25} className="flex-1">
                <Button asChild size="lg" variant="outline" className="w-full justify-center rounded-full px-8">
                  <a href={personal.resumeUrl} download>
                    Download Resume
                    <Download size={18} />
                  </a>
                </Button>
              </Magnetic>
            </div>

            {/* Stat Counters Row */}
            <div className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
              {personal.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-heading text-2xl font-extrabold text-primary">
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
            className="lg:col-span-5 lg:-mt-6"
          >
            <TiltCard maxTilt={8} className="mx-auto aspect-4/5 w-full max-w-[340px] rounded-3xl lg:ml-auto lg:mr-0">
              <div className="glow-card relative h-full w-full overflow-hidden rounded-3xl border border-border-strong bg-surface">
                <Image
                  src="/profile.jpg"
                  alt={`${personal.name} — Full-Stack & React Native Mobile Developer in Gujranwala, Pakistan`}
                  fill
                  sizes="(min-width: 1024px) 384px, (min-width: 640px) 384px, 90vw"
                  priority
                  quality={80}
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />

                {/* Floating Info Badges */}
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
