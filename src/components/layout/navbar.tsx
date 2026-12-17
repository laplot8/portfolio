"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { nav, personal } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/magnetic";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(nav[0]?.href ?? "");

  useEffect(() => {
    const sections = nav.map(({ href }) => document.querySelector(href));
    const update = () => {
      setScrolled(window.scrollY > 20);
      let current = nav[0].href;
      sections.forEach((section, index) => {
        if (
          section &&
          section.getBoundingClientRect().top <= window.innerHeight * 0.36
        )
          current = nav[index].href;
      });
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      setActiveHref(atEnd ? nav[nav.length - 1].href : current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    window.dispatchEvent(new CustomEvent(open ? "cat:hide" : "cat:show"));
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menu-toggle")?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width:1024px)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    window.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 px-4 sm:px-6">
      <nav
        aria-label="Section shortcuts"
        className="fixed right-2 top-1/2 hidden -translate-y-1/2 min-[1240px]:grid"
      >
        {nav.map(({ href, label }) => (
          <a
            href={href}
            key={href}
            aria-label={label}
            aria-current={activeHref === href ? "location" : undefined}
            className="group relative grid size-9 place-items-center"
          >
            <span className="size-2 rounded-full bg-primary/40 transition-transform group-aria-[current=location]:scale-150 group-aria-[current=location]:bg-primary group-hover:scale-150" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full rounded-full border bg-white px-3 py-1 text-xs font-medium opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {label}
            </span>
          </a>
        ))}
      </nav>
      <nav
        className={cn(
          "mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full border px-5 transition-all duration-300 sm:px-6",
          scrolled
            ? "border-border-strong bg-white/90 backdrop-blur-xl shadow-sm"
            : "border-transparent bg-transparent",
        )}
      >
        {/* Brand / Logo */}
        <Magnetic strength={0.2}>
          <a
            href="#top"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 font-heading text-base font-bold tracking-tight text-foreground"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-primary"
              aria-hidden="true"
            />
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
                  "text-sm font-medium transition-colors hover:text-foreground",
                  activeHref === item.href
                    ? "text-primary font-medium"
                    : "text-muted-foreground",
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
            <Button asChild size="sm" className="rounded-full px-5 text-sm">
              <a href={`mailto:${personal.email}`}>
                Let’s talk
                <ArrowUpRight size={14} />
              </a>
            </Button>
          </Magnetic>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          id="menu-toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground lg:hidden"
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
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-border-strong bg-surface p-6 backdrop-blur-2xl shadow-xl lg:hidden"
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
