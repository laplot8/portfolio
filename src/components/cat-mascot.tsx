"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cat, Sparkles, X, MessageSquare, ArrowRight } from "lucide-react";

const CAT_MESSAGES = [
  { text: "Meow! Welcome to Umar's portfolio!", action: null },
  { text: "Need a React Native app built?", action: "#contact", label: "Hire Umar" },
  { text: "Check out SmartMart flagship project!", action: "#projects", label: "View Project" },
  { text: "Umar specializes in Full-Stack & Mobile dev!", action: "#skills", label: "See Skills" },
  { text: "Looking for a custom web or mobile solution?", action: "#contact", label: "Let's Talk" },
];

export function CatMascot() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isPurring, setIsPurring] = useState(false);

  // Auto rotate messages every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % CAT_MESSAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const currentMsg = CAT_MESSAGES[msgIndex];

  const handleCatClick = () => {
    setIsPurring(true);
    setTimeout(() => setIsPurring(false), 800);
    setMsgIndex((prev) => (prev + 1) % CAT_MESSAGES.length);
    if (!isBubbleOpen) setIsBubbleOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (isMinimized) {
    return (
      <motion.button
        type="button"
        onClick={() => {
          setIsMinimized(false);
          setIsBubbleOpen(true);
        }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.15 }}
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full border border-primary/40 bg-[#12121a]/95 px-3 py-2 text-xs font-mono text-primary shadow-xl backdrop-blur-md"
        aria-label="Open Cat Mascot"
      >
        <Cat size={18} className="text-primary animate-pulse" />
        <span className="hidden sm:inline">Meow!</span>
      </motion.button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col items-start gap-2 pointer-events-none select-none">
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {isBubbleOpen && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto relative max-w-[240px] rounded-2xl border border-primary/30 bg-[#14141e]/95 p-3.5 shadow-2xl backdrop-blur-md"
          >
            {/* Close / Minimize button */}
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground p-0.5 rounded-full"
              aria-label="Minimize mascot"
            >
              <X size={12} />
            </button>

            <div className="flex items-start gap-2">
              <Sparkles size={14} className="text-primary shrink-0 mt-0.5" />
              <div className="space-y-1.5 pr-3">
                <p className="text-xs font-medium text-foreground leading-relaxed">
                  {currentMsg.text}
                </p>
                {currentMsg.action && (
                  <button
                    type="button"
                    onClick={() => scrollToSection(currentMsg.action!)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-primary hover:underline font-semibold"
                  >
                    {currentMsg.label} <ArrowRight size={10} />
                  </button>
                )}
              </div>
            </div>

            {/* Bubble Tail */}
            <div className="absolute -bottom-2 left-6 h-3 w-3 rotate-45 border-r border-b border-primary/30 bg-[#14141e]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Roaming & Bouncing Cat Mascot Character */}
      <motion.div
        className="pointer-events-auto cursor-pointer relative"
        onClick={handleCatClick}
        animate={{
          x: [-6, 6, -6],
          y: [0, -6, 0],
          rotate: [-2, 2, -2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.1 }}
      >
        <motion.div
          animate={isPurring ? { scale: [1, 1.25, 0.95, 1], rotate: [0, -10, 10, 0] } : {}}
          transition={{ duration: 0.5 }}
          className="relative flex items-center justify-center rounded-2xl border border-primary/50 bg-gradient-to-br from-[#1c1c28] to-[#101018] p-3 shadow-2xl shadow-primary/20 backdrop-blur-md group"
        >
          {/* Glowing Aura Ring */}
          <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-md group-hover:bg-primary/20 transition-all" />

          {/* Cat Icon with Ears & Paws styling */}
          <Cat size={26} className="relative z-10 text-primary transition-colors group-hover:text-primary-light" />

          {/* Online / Active Indicator */}
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
