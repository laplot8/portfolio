"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ArrowRight, Volume2 } from "lucide-react";

const MESSAGES = [
  { text: "Meow! I'm patrolling Umar's portfolio! 🐾", action: null },
  { text: "Need a high-performance React Native app?", action: "#contact", label: "Hire Umar" },
  { text: "Check out the SmartMart 32-screen showcase!", action: "#projects", label: "View SmartMart" },
  { text: "Umar builds full-stack web & mobile apps!", action: "#skills", label: "Explore Stack" },
  { text: "Looking for clean architecture & Node.js APIs?", action: "#contact", label: "Get in Touch" },
];

type CatState = "walk-right" | "walk-left" | "idle" | "sleep" | "scratch";

export function CatMascot() {
  const [posX, setPosX] = useState(100);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [state, setState] = useState<CatState>("walk-right");
  const [walkFrame, setWalkFrame] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number }[]>([]);

  const containerRef = useRef<HTMLDivElement>(null);

  // Main Walking Loop
  useEffect(() => {
    if (isMinimized) return;

    const interval = setInterval(() => {
      setPosX((prevX) => {
        const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
        const minX = 40;
        const maxX = screenWidth - 140;

        // Random state change chance (pause to sit/scratch)
        if (Math.random() < 0.03 && (state === "walk-right" || state === "walk-left")) {
          const nextRandom = Math.random();
          if (nextRandom < 0.4) {
            setState("idle");
            setTimeout(() => setState(direction === "right" ? "walk-right" : "walk-left"), 3000);
          } else if (nextRandom < 0.7) {
            setState("scratch");
            setTimeout(() => setState(direction === "right" ? "walk-right" : "walk-left"), 2500);
          }
        }

        if (state === "walk-right") {
          setWalkFrame((f) => (f + 1) % 4);
          if (prevX >= maxX) {
            setDirection("left");
            setState("walk-left");
            return prevX - 3;
          }
          return prevX + 3;
        } else if (state === "walk-left") {
          setWalkFrame((f) => (f + 1) % 4);
          if (prevX <= minX) {
            setDirection("right");
            setState("walk-right");
            return prevX + 3;
          }
          return prevX - 3;
        }

        return prevX;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [state, direction, isMinimized]);

  // Message rotation timer
  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const handleCatClick = () => {
    // Meow reaction hearts
    const newId = Date.now();
    setHearts((prev) => [...prev, { id: newId, x: posX }]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newId));
    }, 1200);

    // Make cat react
    setState("scratch");
    setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    if (!isBubbleOpen) setIsBubbleOpen(true);
    setTimeout(() => setState(direction === "right" ? "walk-right" : "walk-left"), 2000);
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
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full border border-primary/40 bg-[#12121a]/95 px-3 py-1.5 text-xs font-mono text-primary shadow-2xl backdrop-blur-md"
      >
        <span className="text-base">🐱</span>
        <span>Wake Pet Cat</span>
      </motion.button>
    );
  }

  const currentMsg = MESSAGES[msgIndex];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-2 z-40 pointer-events-none select-none transition-all duration-75"
      style={{ transform: `translateX(${posX}px)` }}
    >
      {/* Floating hearts on click */}
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ opacity: 1, y: 0, scale: 0.8 }}
          animate={{ opacity: 0, y: -40, scale: 1.4 }}
          transition={{ duration: 1 }}
          className="absolute -top-6 left-6 text-sm font-bold text-destructive pointer-events-none"
        >
          ❤️ Meow!
        </motion.div>
      ))}

      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {isBubbleOpen && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute -top-24 -left-12 z-50 w-56 rounded-2xl border border-primary/30 bg-[#12121c]/95 p-3 shadow-2xl backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setIsMinimized(true)}
              className="absolute top-1.5 right-2 text-muted-foreground hover:text-foreground p-0.5"
              aria-label="Hide pet"
            >
              <X size={12} />
            </button>

            <div className="flex items-start gap-2">
              <Sparkles size={13} className="text-primary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-[11px] font-medium text-foreground leading-relaxed">
                  {currentMsg.text}
                </p>
                {currentMsg.action && (
                  <button
                    type="button"
                    onClick={() => scrollToSection(currentMsg.action!)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-primary hover:underline font-semibold"
                  >
                    {currentMsg.label} <ArrowRight size={9} />
                  </button>
                )}
              </div>
            </div>

            {/* Pointer tail */}
            <div className="absolute -bottom-2 left-16 h-2.5 w-2.5 rotate-45 border-r border-b border-primary/30 bg-[#12121c]" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Walking Cat Vector Graphic */}
      <div
        className="pointer-events-auto cursor-pointer relative group"
        onClick={handleCatClick}
      >
        <svg
          width="64"
          height="48"
          viewBox="0 0 64 48"
          className={`transition-transform duration-200 ${
            direction === "left" ? "scale-x-[-1]" : "scale-x-1"
          }`}
        >
          {/* Cat Shadow */}
          <ellipse cx="32" cy="44" rx="22" ry="3" fill="rgba(0,0,0,0.3)" />

          {/* Tail with Swaying Animation */}
          <motion.path
            d="M 12 30 Q 4 18 8 10"
            fill="none"
            stroke="#f5a524"
            strokeWidth="4"
            strokeLinecap="round"
            animate={{
              d: [
                "M 12 30 Q 4 18 8 10",
                "M 12 30 Q 2 22 6 12",
                "M 12 30 Q 4 18 8 10",
              ],
            }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Cat Body */}
          <ellipse cx="28" cy="30" rx="16" ry="11" fill="#1e1e2d" stroke="#f5a524" strokeWidth="2" />

          {/* Cat Head */}
          <circle cx="44" cy="22" r="11" fill="#1e1e2d" stroke="#f5a524" strokeWidth="2" />

          {/* Ears */}
          <polygon points="37,14 41,4 45,13" fill="#f5a524" />
          <polygon points="45,13 50,4 53,15" fill="#f5a524" />

          {/* Cat Eyes */}
          <circle cx="46" cy="20" r="2" fill="#f5a524" />
          <circle cx="51" cy="20" r="2" fill="#f5a524" />
          <circle cx="46.5" cy="19.5" r="0.7" fill="#000" />
          <circle cx="51.5" cy="19.5" r="0.7" fill="#000" />

          {/* Cute Nose & Whiskers */}
          <polygon points="48,22 50,22 49,23.5" fill="#f5a524" />
          <line x1="52" y1="22" x2="60" y2="20" stroke="#f5a524" strokeWidth="1" opacity="0.6" />
          <line x1="52" y1="23" x2="60" y2="24" stroke="#f5a524" strokeWidth="1" opacity="0.6" />
          <line x1="44" y1="22" x2="36" y2="20" stroke="#f5a524" strokeWidth="1" opacity="0.6" />
          <line x1="44" y1="23" x2="36" y2="24" stroke="#f5a524" strokeWidth="1" opacity="0.6" />

          {/* Animated Walking Legs */}
          {state.startsWith("walk") ? (
            <g stroke="#f5a524" strokeWidth="3" strokeLinecap="round">
              {/* Front Leg 1 */}
              <line
                x1="40"
                y1="38"
                x2={walkFrame % 2 === 0 ? "44" : "36"}
                y2="44"
              />
              {/* Front Leg 2 */}
              <line
                x1="44"
                y1="38"
                x2={walkFrame % 2 === 0 ? "36" : "44"}
                y2="44"
              />
              {/* Back Leg 1 */}
              <line
                x1="18"
                y1="38"
                x2={walkFrame % 2 === 0 ? "22" : "14"}
                y2="44"
              />
              {/* Back Leg 2 */}
              <line
                x1="22"
                y1="38"
                x2={walkFrame % 2 === 0 ? "14" : "22"}
                y2="44"
              />
            </g>
          ) : state === "scratch" ? (
            <g stroke="#f5a524" strokeWidth="3" strokeLinecap="round">
              <line x1="40" y1="38" x2="40" y2="44" />
              <line x1="20" y1="38" x2="20" y2="44" />
              {/* Scratching leg moving up to ear */}
              <motion.line
                x1="24"
                y1="36"
                x2="38"
                y2="14"
                animate={{ x2: [38, 42, 38] }}
                transition={{ duration: 0.2, repeat: Infinity }}
              />
            </g>
          ) : (
            /* Sitting / Stationary Legs */
            <g stroke="#f5a524" strokeWidth="3" strokeLinecap="round">
              <line x1="40" y1="38" x2="40" y2="44" />
              <line x1="44" y1="38" x2="44" y2="44" />
              <line x1="18" y1="38" x2="18" y2="44" />
              <line x1="22" y1="38" x2="22" y2="44" />
            </g>
          )}
        </svg>

        {/* Action Status Tag on Hover */}
        <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/80 text-[9px] font-mono text-primary px-1.5 py-0.5 rounded backdrop-blur">
          {state === "idle" ? "sitting 🐾" : state === "scratch" ? "scratching 🐾" : "walking 🐾"}
        </div>
      </div>
    </div>
  );
}
