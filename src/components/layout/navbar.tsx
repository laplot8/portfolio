"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { nav, personal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(nav[0]?.href ?? "");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    window.dispatchEvent(new CustomEvent(open ? "cat:hide" : "cat:show"));
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 px-4 sm:px-6">
      {/* Top Scroll Progress Line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-primary origin-left z-50"
        style={{ scaleX }}
      />

      <nav
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border px-5 transition-all duration-300 sm:px-6",
          scrolled
            ? "border-border-strong bg-white/85 backdrop-blur-xl shadow-lg shadow-slate-200/50"
            : "border-transparent bg-transparent"
        )}
      >
        {/* Brand / Logo */}
        <Magnetic strength={0.2}>
          <a
            href="#top"
            className="flex items-center gap-2 font-heading text-base font-bold tracking-tight text-foreground"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary" />
            Umar Azam
          </a>
        </Magnetic>

        {/* Desktop Nav Links */}
        <ul className="hidden flex-1 items-center justify-center gap-7 lg:flex">
          {nav.map((item) => (
            <li key={item.href} className="relative">
              <a
                href={item.href}
                aria-current={activeHref === item.href ? "location" : undefined}
                className={cn(
                  "font-mono text-xs transition-colors hover:text-foreground",
                  activeHref === item.href
                    ? "text-primary font-medium"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </a>
              {activeHref === item.href && (
                <motion.div
                  layoutId="nav-active-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-[1.5px] rounded-full bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Magnetic strength={0.3}>
            <Button asChild size="sm" className="rounded-full font-mono text-xs">
              <a href={`mailto:${personal.email}`}>
                Let&apos;s Talk
                <ArrowUpRight size={14} />
              </a>
            </Button>
          </Magnetic>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground lg:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-border-strong bg-white/95 p-6 backdrop-blur-2xl shadow-xl lg:hidden"
          >
            <ul className="flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-heading text-lg font-medium text-foreground hover:bg-surface-2"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-4">
                <Button asChild className="w-full rounded-full">
                  <a href={`mailto:${personal.email}`}>Get In Touch</a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
