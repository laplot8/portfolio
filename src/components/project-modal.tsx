"use client";

import { useLayoutEffect, useRef } from "react";
import { ProjectDetails } from "./project-details";
import { projectPath } from "@/lib/seo";
import { X } from "lucide-react";
import type { Project } from "@/lib/data";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const modal = ref.current!;
    const opener = document.activeElement;
    const previous = document.body.style.overflow;
    modal.showModal();
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("cat:hide"));
    return () => {
      modal.close();
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
      document.body.style.overflow = previous;
      window.dispatchEvent(new Event("cat:show"));
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onScroll={({ currentTarget: el }) => {
        const distance = el.scrollHeight - el.clientHeight;
        el.style.setProperty(
          "--progress",
          String(distance > 0 ? el.scrollTop / distance : 0),
        );
      }}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`case m-auto max-h-[88dvh] w-[94%] overflow-auto overscroll-contain rounded-3xl bg-surface text-foreground backdrop:bg-slate-950/65 max-w-2xl`}
    >
      <div>
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b bg-surface/95 px-6 py-4 backdrop-blur">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
            style={{ transform: "scaleX(var(--progress,0))" }}
          />
          <h2 id="case-title" className="font-heading text-2xl font-bold">
            {project.name}
          </h2>
          <button
            className="rounded-full bg-surface-2 p-3"
            aria-label="Close project"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </header>
        <div className={`grid gap-7 p-6 md:p-8 `}>
          <ProjectDetails project={project} />
          <a
            href={projectPath(project)}
            className="text-link font-semibold text-primary"
          >
            Open full project page →
          </a>
        </div>
      </div>
    </dialog>
  );
}
