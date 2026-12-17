"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const { scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
          aria-label="Scroll to top"
          className="fixed bottom-4 right-3 z-40 flex sm:bottom-6 sm:right-6 h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-muted-foreground shadow-lg shadow-slate-200/70 transition-colors duration-200 hover:border-primary hover:text-primary hover:shadow-primary/20"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 44 44"
            className="absolute inset-0 -rotate-90 text-primary"
          >
            <motion.circle
              cx="22"
              cy="22"
              r="20.5"
              stroke="currentColor"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
