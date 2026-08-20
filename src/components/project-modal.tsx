"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Lock, CheckCircle2, Cpu } from "lucide-react";
import type { Project } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectMockup } from "@/components/project-mockup";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Modal Drawer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border-strong bg-[#0d0d12] p-6 shadow-2xl sm:p-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            {/* Header Badge & Year */}
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
                CASE STUDY · {project.year}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.status === "shipped" ? "Production Shipped" : "In Active Development"}
              </span>
            </div>

            {/* Project Title */}
            <h2 className="mt-4 font-heading text-3xl font-bold sm:text-4xl text-foreground">
              {project.name}
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              {project.tagline}
            </p>

            {/* Interactive Mockup Component */}
            <div className="mt-8">
              <ProjectMockup slug={project.slug} />
            </div>

            {/* Detailed Content */}
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="space-y-6 md:col-span-7">
                <div>
                  <h3 className="font-mono text-xs tracking-wider text-primary uppercase">
                    Overview
                  </h3>
                  <p className="mt-2 leading-relaxed text-foreground/90">
                    {project.description}
                  </p>
                </div>

                {project.problem && (
                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-primary uppercase">
                      Problem & Architecture
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.problem}
                    </p>
                  </div>
                )}

                {project.contribution && (
                  <div>
                    <h3 className="font-mono text-xs tracking-wider text-primary uppercase">
                      My Direct Contribution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {project.contribution}
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6 md:col-span-5">
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase">
                    <CheckCircle2 size={14} /> Key Features
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-foreground/85">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="my-4 h-px bg-border" />

                  <h3 className="flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase">
                    <Cpu size={14} /> Technology Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="primary">
                        {t}
                      </Badge>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 space-y-3">
                    {project.liveUrl && (
                      <Button asChild className="w-full">
                        <a href={project.liveUrl} target="_blank" rel="noreferrer">
                          {project.slug === "smartmart" ? "Download Release APK" : "Open Live Project"}
                          <ArrowUpRight size={16} />
                        </a>
                      </Button>
                    )}
                    {project.repoPrivate && (
                      <div className="flex items-center justify-center gap-2 rounded-full border border-border bg-surface-2 py-2 text-xs font-mono text-muted-foreground">
                        <Lock size={13} />
                        Source Private — Available on Request
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
