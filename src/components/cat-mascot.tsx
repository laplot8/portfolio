"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ArrowRight, Heart } from "lucide-react";

const MESSAGES = [
  { text: "Meow! I'm Umar's AI pet cat! 🐾", action: null },
  { text: "Looking for a top React Native app developer?", action: "#contact", label: "Hire Umar" },
  { text: "Explore the SmartMart 32-screen showcase!", action: "#projects", label: "View Projects" },
  { text: "Umar specializes in Full-Stack & Mobile apps!", action: "#skills", label: "See Skills" },
  { text: "Need a fast modern website or API?", action: "#contact", label: "Contact Umar" },
];

export function CatMascot() {
  const [posX, setPosX] = useState(60);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isWalking, setIsWalking] = useState(true);
  const [walkFrame, setWalkFrame] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  // Walking movement interval across bottom of screen
  useEffect(() => {
    if (isMinimized) return;

    const interval = setInterval(() => {
      if (!isWalking) return;

      setPosX((prevX) => {
        const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
        const minX = 30;
        const maxX = Math.max(minX + 200, screenWidth - 160);

        // Randomly pause walking to sit for a few seconds
        if (Math.random() < 0.02) {
          setIsWalking(false);
          setTimeout(() => setIsWalking(true), 2500);
          return prevX;
        }

        setWalkFrame((f) => (f + 1) % 4);

        if (direction === "right") {
          if (prevX >= maxX) {
            setDirection("left");
            return prevX - 4;
          }
          return prevX + 4;
        } else {
          if (prevX <= minX) {
            setDirection("right");
            return prevX + 4;
          }
          return prevX - 4;
        }
      });
    }, 50);

    return () => clearInterval(interval);
  }, [direction, isWalking, isMinimized]);

  // Message rotation interval
  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleCatClick = () => {
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1200);

    setIsWalking(false);
    setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    if (!isBubbleOpen) setIsBubbleOpen(true);
    setTimeout(() => setIsWalking(true), 2000);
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
        className="fixed bottom-5 left-5 z-[9999] flex items-center gap-2 rounded-full border-2 border-[#f5a524] bg-[#12121a] px-3.5 py-2 font-mono text-xs text-[#f5a524] shadow-2xl backdrop-blur-lg"
      >
        <span className="text-base animate-bounce">🐱</span>
        <span className="font-bold">Wake Pet Cat</span>
      </motion.button>
    );
  }

  const currentMsg = MESSAGES[msgIndex];

  return (
    <div
      className="fixed bottom-3 z-[9999] pointer-events-none select-none"
      style={{ left: `${posX}px` }}
    >
      {/* Click reaction heart */}
      <AnimatePresence>
        {showHeart && (
          <motion.div
            initial={{ opacity: 1, y: 0, scale: 0.8 }}
            animate={{ opacity: 0, y: -45, scale: 1.3 }}
            exit={{ opacity: 0 }}
            className="absolute -top-7 left-8 flex items-center gap-1 font-bold text-xs text-[#f5a524] bg-black/90 px-2 py-0.5 rounded-full border border-[#f5a524]/40"
          >
            <Heart size={12} className="fill-[#f5a524] text-[#f5a524]" />
            <span>Purr!</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {isBubbleOpen && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute -top-24 -left-10 z-[9999] w-60 rounded-2xl border-2 border-[#f5a524]/60 bg-[#0f0f18] p-3 shadow-[0_10px_30px_rgba(245,165,36,0.25)] backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              className="absolute top-1.5 right-2 text-muted-foreground hover:text-white p-1"
              aria-label="Hide pet"
            >
              <X size={13} />
            </button>

            <div className="flex items-start gap-2">
              <Sparkles size={14} className="text-[#f5a524] shrink-0 mt-0.5" />
              <div className="space-y-1 pr-2">
                <p className="text-xs font-semibold text-white leading-relaxed">
                  {currentMsg.text}
                </p>
                {currentMsg.action && (
                  <button
                    type="button"
                    onClick={() => scrollToSection(currentMsg.action!)}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#f5a524] hover:underline font-bold"
                  >
                    {currentMsg.label} <ArrowRight size={10} />
                  </button>
                )}
              </div>
            </div>

            {/* Bubble Tail */}
            <div className="absolute -bottom-2 left-14 h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#f5a524]/60 bg-[#0f0f18]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bright Amber Animated Walking Cat */}
      <div
        className="pointer-events-auto cursor-pointer relative group transition-transform"
        onClick={handleCatClick}
      >
        <svg
          width="76"
          height="54"
          viewBox="0 0 76 54"
          className={`transition-transform duration-200 ${
            direction === "left" ? "scale-x-[-1]" : "scale-x-1"
          }`}
        >
          {/* Soft Shadow */}
          <ellipse cx="38" cy="50" rx="26" ry="3.5" fill="rgba(0,0,0,0.5)" />

          {/* Wagging Tail */}
          <motion.path
            d="M 16 34 Q 4 20 10 8"
            fill="none"
            stroke="#f5a524"
            strokeWidth="5"
            strokeLinecap="round"
            animate={{
              d: [
                "M 16 34 Q 4 20 10 8",
                "M 16 34 Q 2 26 6 12",
                "M 16 34 Q 4 20 10 8",
              ],
            }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Cat Body - Warm Amber Orange */}
          <ellipse cx="34" cy="34" rx="20" ry="13" fill="#f5a524" stroke="#d97706" strokeWidth="2" />
          {/* Soft Belly highlight */}
          <ellipse cx="36" cy="36" rx="13" ry="8" fill="#fbbf24" opacity="0.8" />

          {/* Cat Head */}
          <circle cx="54" cy="24" r="14" fill="#f5a524" stroke="#d97706" strokeWidth="2" />

          {/* Ears */}
          <polygon points="44,15 48,2 54,14" fill="#d97706" />
          <polygon points="46,14 49,5 52,13" fill="#fef3c7" />

          <polygon points="55,14 61,2 65,16" fill="#d97706" />
          <polygon points="57,14 61,5 63,15" fill="#fef3c7" />

          {/* Cat Face & Big Cute Eyes */}
          <circle cx="56" cy="22" r="3.5" fill="#ffffff" />
          <circle cx="63" cy="22" r="3.5" fill="#ffffff" />
          <circle cx="57" cy="22" r="2" fill="#0f172a" />
          <circle cx="64" cy="22" r="2" fill="#0f172a" />
          {/* Eye Sparkle */}
          <circle cx="56.5" cy="21" r="0.8" fill="#ffffff" />
          <circle cx="63.5" cy="21" r="0.8" fill="#ffffff" />

          {/* Cute Pinkish Nose */}
          <polygon points="59,25 61,25 60,26.5" fill="#ef4444" />

          {/* Whiskers (White for max visibility) */}
          <line x1="62" y1="25" x2="74" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="62" y1="26" x2="74" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="54" y1="25" x2="42" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="54" y1="26" x2="42" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

          {/* Legs (Animated Walking Movement) */}
          {isWalking ? (
            <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
              <line x1="48" y1="44" x2={walkFrame % 2 === 0 ? "54" : "42"} y2="50" />
              <line x1="52" y1="44" x2={walkFrame % 2 === 0 ? "42" : "54"} y2="50" />
              <line x1="22" y1="44" x2={walkFrame % 2 === 0 ? "28" : "16"} y2="50" />
              <line x1="26" y1="44" x2={walkFrame % 2 === 0 ? "16" : "28"} y2="50" />
            </g>
          ) : (
            <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
              <line x1="48" y1="44" x2="48" y2="50" />
              <line x1="52" y1="44" x2="52" y2="50" />
              <line x1="22" y1="44" x2="22" y2="50" />
              <line x1="26" y1="44" x2="26" y2="50" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
