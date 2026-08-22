"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Lock, CheckCircle2, Cpu, Terminal, Layers } from "lucide-react";
import type { Project } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectMockup } from "@/components/project-mockup";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedImage, setSelectedImage] = useState<{ title: string; category: string; path: string } | null>(null);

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
            className="fixed inset-0 bg-background/85 backdrop-blur-md"
          />

          {/* Modal Drawer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-border-strong bg-white p-5 shadow-2xl sm:p-8"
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
            <div className="flex flex-wrap items-center gap-2 pr-12 sm:gap-3">
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary font-semibold">
                CASE STUDY · {project.year}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {project.status === "shipped" ? "Production Signed & Shipped" : "In Active Development"}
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
            <div className="mt-6">
              <ProjectMockup slug={project.slug} />
            </div>

            {/* App Screenshots Grid (if present) */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="mt-6">
                <h3 className="flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase mb-4">
                  <Layers size={14} /> Application Screenshots & Workflows ({project.screenshots.length})
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
                  {project.screenshots.map((s) => (
                    <button
                      key={s.path}
                      type="button"
                      onClick={() => setSelectedImage(s)}
                      className="group relative aspect-[720/1522] overflow-hidden rounded-xl border border-border bg-surface shadow-md transition-all hover:border-primary hover:scale-105"
                    >
                      <Image
                        src={s.path}
                        alt={s.title}
                        fill
                        sizes="160px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 transition-opacity group-hover:opacity-100 flex flex-col items-center justify-center p-2 text-center text-[10px] font-mono text-white">
                        <span className="font-semibold text-primary">{s.category}</span>
                        <span className="line-clamp-2 mt-1">{s.title}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed Content */}
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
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
                      Problem & Real-World Reality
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

                {/* Architecture Breakdown if available */}
                {project.architectureDetails && (
                  <div className="rounded-2xl border border-border bg-surface p-5 space-y-3">
                    <h3 className="flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase">
                      <Terminal size={14} /> Production Architecture Specifications
                    </h3>
                    {project.architectureDetails.frontend && (
                      <div>
                        <span className="font-mono text-xs font-semibold text-secondary">
                          Frontend:
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {project.architectureDetails.frontend}
                        </p>
                      </div>
                    )}
                    {project.architectureDetails.backend && (
                      <div>
                        <span className="font-mono text-xs font-semibold text-primary">
                          Backend:
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {project.architectureDetails.backend}
                        </p>
                      </div>
                    )}
                    {project.architectureDetails.testing && (
                      <div>
                        <span className="font-mono text-xs font-semibold text-success">
                          Testing Suite:
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {project.architectureDetails.testing}
                        </p>
                      </div>
                    )}
                    {project.architectureDetails.security && (
                      <div>
                        <span className="font-mono text-xs font-semibold text-destructive">
                          Security Posture:
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {project.architectureDetails.security}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6 md:col-span-5">
                <div className="rounded-2xl border border-border bg-surface p-5">
                  <h3 className="flex items-center gap-2 font-mono text-xs tracking-wider text-primary uppercase">
                    <CheckCircle2 size={14} /> Key Accomplishments
                  </h3>
                  <ul className="mt-3 space-y-2 text-xs text-foreground/85">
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
                          {project.slug === "smartmart" ? "Download Production APK" : "Open Live Project"}
                          <ArrowUpRight size={16} />
                        </a>
                      </Button>
                    )}
                    {project.repoPrivate && (
                      <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-xs font-mono text-muted-foreground">
                        <Lock size={13} className="shrink-0 text-muted-foreground" />
                        <span className="text-center leading-tight">
                          <span className="block font-semibold text-foreground">
                            Source Private
                          </span>
                          <span className="block text-[10px]">Available on Request</span>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Image Preview Zoom Lightbox */}
          {selectedImage && (
            <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black/90 p-4" onClick={() => setSelectedImage(null)}>
              <div className="relative h-full max-h-[80vh] w-full max-w-sm">
                <Image
                  src={selectedImage.path}
                  alt={selectedImage.title}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="mt-4 font-mono text-sm text-primary font-medium text-center">
                {selectedImage.title} ({selectedImage.category})
              </p>
              <button
                type="button"
                className="absolute top-4 right-4 rounded-full bg-surface p-3 text-white"
                onClick={() => setSelectedImage(null)}
              >
                <X size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
