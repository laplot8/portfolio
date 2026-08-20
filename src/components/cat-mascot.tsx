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
  const [walkStep, setWalkStep] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showHeart, setShowHeart] = useState(false);

  // Ball play state
  const [ball, setBall] = useState<{ active: boolean; x: number; kicks: number }>({
    active: false,
    x: 0,
    kicks: 0,
  });

  // Throw Yarn Ball action
  const throwYarnBall = () => {
    const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1000;
    const targetX = direction === "right"
      ? Math.min(posX + 220, screenWidth - 120)
      : Math.max(posX - 220, 40);

    setBall({ active: true, x: targetX, kicks: 0 });
    setIsWalking(true);
    if (!isBubbleOpen) setIsBubbleOpen(true);
  };

  // Main game loop (Movement & Ball Chasing)
  useEffect(() => {
    if (isMinimized) return;

    const interval = setInterval(() => {
      if (!isWalking) return;

      setPosX((prevX) => {
        const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
        const minX = 20;
        const maxX = Math.max(minX + 200, screenWidth - 140);

        // If chasing ball
        if (ball.active) {
          const speed = 7; // Run faster when chasing ball!
          const distance = ball.x - prevX;

          if (Math.abs(distance) < 25) {
            // Cat caught the ball! Bat it forward!
            if (ball.kicks < 2) {
              const newBallX = direction === "right"
                ? Math.min(ball.x + 180, maxX)
                : Math.max(ball.x - 180, minX);
              setBall((b) => ({ ...b, x: newBallX, kicks: b.kicks + 1 }));
              setShowHeart(true);
              setTimeout(() => setShowHeart(false), 800);
            } else {
              // Finish ball play session
              setBall({ active: false, x: 0, kicks: 0 });
              setShowHeart(true);
              setTimeout(() => setShowHeart(false), 1200);
            }
            return prevX;
          }

          // Walk/run towards ball
          if (distance > 0) {
            setDirection("right");
            setWalkStep((s) => (s + 1) % 4);
            return Math.min(prevX + speed, maxX);
          } else {
            setDirection("left");
            setWalkStep((s) => (s + 1) % 4);
            return Math.max(prevX - speed, minX);
          }
        }

        // Standard roaming movement
        if (Math.random() < 0.015) {
          setIsWalking(false);
          setTimeout(() => setIsWalking(true), 2200);
          return prevX;
        }

        setWalkStep((s) => (s + 1) % 4);

        if (direction === "right") {
          if (prevX >= maxX) {
            setDirection("left");
            return prevX - 3;
          }
          return prevX + 3;
        } else {
          if (prevX <= minX) {
            setDirection("right");
            return prevX + 3;
          }
          return prevX - 3;
        }
      });
    }, 45);

    return () => clearInterval(interval);
  }, [direction, isWalking, isMinimized, ball]);

  // Message timer
  useEffect(() => {
    const timer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handleCatClick = () => {
    if (!ball.active) {
      throwYarnBall();
    } else {
      setShowHeart(true);
      setTimeout(() => setShowHeart(false), 1200);
      setIsWalking(false);
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
      if (!isBubbleOpen) setIsBubbleOpen(true);
      setTimeout(() => setIsWalking(true), 2000);
    }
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

  // Alternating leg offsets for smooth 4-step walk cycle
  const leg1Offset = isWalking ? (walkStep % 2 === 0 ? 6 : -6) : 0;
  const leg2Offset = isWalking ? (walkStep % 2 === 0 ? -6 : 6) : 0;

  return (
    <>
      {/* Interactive Floating Yarn Ball */}
      <AnimatePresence>
        {ball.active && (
          <motion.div
            initial={{ scale: 0, y: -20, rotate: 0 }}
            animate={{
              scale: 1,
              x: ball.x,
              y: 0,
              rotate: ball.x * 4,
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14 }}
            className="fixed bottom-4 z-[9998] flex items-center justify-center cursor-pointer pointer-events-auto"
            onClick={throwYarnBall}
            title="Click to throw ball again!"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#d97706] to-[#f5a524] shadow-[0_0_15px_rgba(245,165,36,0.6)] border border-white/40">
              <span className="text-sm">🧶</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="fixed bottom-3 z-[9999] pointer-events-none select-none transition-all duration-75"
        style={{ transform: `translateX(${posX}px)` }}
      >
        {/* Click / Catch Heart Reaction */}
        <AnimatePresence>
          {showHeart && (
            <motion.div
              initial={{ opacity: 1, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, y: -45, scale: 1.3 }}
              exit={{ opacity: 0 }}
              className="absolute -top-7 left-6 flex items-center gap-1 font-bold text-xs text-[#f5a524] bg-black/90 px-2.5 py-0.5 rounded-full border border-[#f5a524]/60 shadow-lg"
            >
              <Heart size={12} className="fill-[#f5a524] text-[#f5a524]" />
              <span>{ball.active ? "Chasing Ball! 🧶" : "Purr! 🐾"}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Speech Bubble */}
        <AnimatePresence mode="wait">
          {isBubbleOpen && (
            <motion.div
              key={ball.active ? "ball-active" : msgIndex}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto absolute -top-26 -left-10 z-[9999] w-60 rounded-2xl border-2 border-[#f5a524]/60 bg-[#0f0f18] p-3 shadow-[0_10px_30px_rgba(245,165,36,0.25)] backdrop-blur-xl"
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
                    {ball.active ? "Wheee! Chasing the yarn ball! 🧶 Click cat or ball to play!" : currentMsg.text}
                  </p>
                  {!ball.active && currentMsg.action && (
                    <button
                      type="button"
                      onClick={() => scrollToSection(currentMsg.action!)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#f5a524] hover:underline font-bold"
                    >
                      {currentMsg.label} <ArrowRight size={10} />
                    </button>
                  )}
                  {!ball.active && (
                    <button
                      type="button"
                      onClick={throwYarnBall}
                      className="mt-1 block font-mono text-[10px] text-[#fbbf24] hover:underline font-semibold"
                    >
                      🎾 Throw Yarn Ball to Play
                    </button>
                  )}
                </div>
              </div>

              {/* Pointer Tail */}
              <div className="absolute -bottom-2 left-14 h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#f5a524]/60 bg-[#0f0f18]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cat Canvas & Walking SVG */}
        <div
          className="pointer-events-auto cursor-pointer relative group"
          onClick={handleCatClick}
          title="Click cat to play ball!"
        >
          <svg width="76" height="54" viewBox="0 0 76 54">
            <g
              transform={
                direction === "left"
                  ? "translate(76, 0) scale(-1, 1)"
                  : "translate(0, 0)"
              }
            >
              {/* Ground Shadow */}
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
                transition={{ duration: ball.active ? 0.4 : 1, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Cat Body */}
              <ellipse cx="34" cy="34" rx="20" ry="13" fill="#f5a524" stroke="#d97706" strokeWidth="2" />
              <ellipse cx="36" cy="36" rx="13" ry="8" fill="#fbbf24" opacity="0.8" />

              {/* Cat Head */}
              <circle cx="54" cy="24" r="14" fill="#f5a524" stroke="#d97706" strokeWidth="2" />

              {/* Ears */}
              <polygon points="44,15 48,2 54,14" fill="#d97706" />
              <polygon points="46,14 49,5 52,13" fill="#fef3c7" />

              <polygon points="55,14 61,2 65,16" fill="#d97706" />
              <polygon points="57,14 61,5 63,15" fill="#fef3c7" />

              {/* Big Cute Eyes */}
              <circle cx="56" cy="22" r="3.5" fill="#ffffff" />
              <circle cx="63" cy="22" r="3.5" fill="#ffffff" />
              <circle cx="57" cy="22" r="2" fill="#0f172a" />
              <circle cx="64" cy="22" r="2" fill="#0f172a" />
              <circle cx="56.5" cy="21" r="0.8" fill="#ffffff" />
              <circle cx="63.5" cy="21" r="0.8" fill="#ffffff" />

              {/* Pink Nose */}
              <polygon points="59,25 61,25 60,26.5" fill="#ef4444" />

              {/* White Whiskers */}
              <line x1="62" y1="25" x2="74" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="62" y1="26" x2="74" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="25" x2="42" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="26" x2="42" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

              {/* Walking / Running Legs */}
              <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
                <line x1="48" y1="44" x2={48 + leg1Offset} y2="50" />
                <line x1="52" y1="44" x2={52 + leg2Offset} y2="50" />
                <line x1="22" y1="44" x2={22 + leg2Offset} y2="50" />
                <line x1="26" y1="44" x2={26 + leg1Offset} y2="50" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}
