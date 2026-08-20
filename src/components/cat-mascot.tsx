"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ArrowRight, Heart, Zap, HelpCircle } from "lucide-react";

// --- Types & Interfaces ---
type CatState =
  | "idle"
  | "walk"
  | "run"
  | "sit"
  | "stretch"
  | "jump"
  | "play"
  | "sleep"
  | "investigate"
  | "surprised"
  | "turbo";

type BallState =
  | "hidden"
  | "appearing"
  | "rolling"
  | "bouncing"
  | "escaping"
  | "caught"
  | "disappearing";

type Direction = "left" | "right";

interface SpeechMessage {
  text: string;
  action?: string | null;
  label?: string;
  badge?: string;
}

// --- Messages & Dialogue Bank ---
const ROAMING_MESSAGES: SpeechMessage[] = [
  { text: "Meow! I'm Umar's AI pet character! 🐾", action: null },
  { text: "Looking for a top React Native app developer?", action: "#contact", label: "Hire Umar" },
  { text: "Check out the SmartMart 32-screen flagship project!", action: "#projects", label: "View Projects" },
  { text: "Umar specializes in Full-Stack & Mobile engineering!", action: "#skills", label: "Explore Stack" },
  { text: "Need a high-performance modern web or mobile app?", action: "#contact", label: "Contact Umar" },
];

const CURSOR_MESSAGES = [
  "Meow! 👋 Looking at me?",
  "Hey there! Curious about Umar's work?",
  "I see your cursor! 🐾",
  "Wanna play with my yarn ball? 🧶",
];

const BALL_MESSAGES = [
  "Ooh! A yarn ball! 🧶",
  "Chasing it down! 💨",
  "Gotcha! Paw kick! 🐾",
  "Almost caught it! ⚽",
  "Purr... that was fun! ❤️",
];

const SECTION_MESSAGES: Record<string, string> = {
  projects: "Ooh... Umar built these flagship apps! 🚀",
  skills: "That's a lot of technologies in Umar's stack! ⚡",
  about: "Want to know more about my developer human? 👤",
  contact: "You should probably hire Umar today! 💼",
};

export function CatMascot() {
  // --- Core States ---
  const [posX, setPosX] = useState(80);
  const [direction, setDirection] = useState<Direction>("right");
  const [catState, setCatState] = useState<CatState>("walk");
  const [walkStep, setWalkStep] = useState(0);

  // Ball State
  const [ballState, setBallState] = useState<BallState>("hidden");
  const [ballX, setBallX] = useState(0);
  const [ballKicks, setBallKicks] = useState(0);

  // UI & Interaction States
  const [message, setMessage] = useState<SpeechMessage>(ROAMING_MESSAGES[0]);
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showParticle, setShowParticle] = useState<"heart" | "zap" | "question" | null>(null);

  // Easter Egg State
  const [clickTimestamps, setClickTimestamps] = useState<number[]>([]);
  const [isTurboMode, setIsTurboMode] = useState(false);

  // Section & Cursor Tracking Refs
  const lastSectionRef = useRef<string>("");
  const sectionCooldownRef = useRef<number>(0);
  const cursorReactionCooldownRef = useRef<number>(0);
  const lastActivityTimeRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);

  // Helper to safely trigger floating particles
  const triggerParticle = useCallback((type: "heart" | "zap" | "question") => {
    setShowParticle(type);
    setTimeout(() => setShowParticle(null), 1200);
  }, []);

  // --- 1. Cursor & AFK Activity Tracking ---
  useEffect(() => {
    lastActivityTimeRef.current = Date.now();

    const handleActivity = () => {
      lastActivityTimeRef.current = Date.now();
      // Wake up cat if sleeping
      if (catState === "sleep") {
        setCatState("stretch");
        setMessage({ text: "Yawn... I'm awake! 🐾", action: null });
        setTimeout(() => setCatState("walk"), 1800);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleActivity();

      // Check distance from cursor to cat
      const now = Date.now();
      if (
        now - cursorReactionCooldownRef.current > 12000 &&
        catState !== "sleep" &&
        catState !== "turbo" &&
        ballState === "hidden"
      ) {
        const catElement = document.getElementById("cat-mascot-container");
        if (catElement) {
          const rect = catElement.getBoundingClientRect();
          const catCenterX = rect.left + rect.width / 2;
          const catCenterY = rect.top + rect.height / 2;
          const dist = Math.hypot(e.clientX - catCenterX, e.clientY - catCenterY);

          if (dist < 130) {
            cursorReactionCooldownRef.current = now;
            const newDir = e.clientX < catCenterX ? "left" : "right";
            setDirection(newDir);
            setCatState("investigate");
            triggerParticle("question");

            const randomMsg = CURSOR_MESSAGES[Math.floor(Math.random() * CURSOR_MESSAGES.length)];
            setMessage({ text: randomMsg });
            setIsBubbleOpen(true);

            setTimeout(() => {
              setCatState("walk");
            }, 2000);
          }
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleActivity, { passive: true });
    window.addEventListener("keydown", handleActivity, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleActivity);
      window.removeEventListener("keydown", handleActivity);
    };
  }, [catState, ballState, triggerParticle]);

  // --- 2. Portfolio Scroll & Section Awareness ---
  useEffect(() => {
    const sections = ["projects", "skills", "about", "contact"];
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          const now = Date.now();

          if (
            sectionId !== lastSectionRef.current &&
            now - sectionCooldownRef.current > 14000 &&
            catState !== "sleep" &&
            ballState === "hidden"
          ) {
            lastSectionRef.current = sectionId;
            sectionCooldownRef.current = now;

            const text = SECTION_MESSAGES[sectionId];
            if (text) {
              setMessage({
                text,
                action: `#${sectionId}`,
                label: `Go to ${sectionId}`,
              });
              setIsBubbleOpen(true);
              triggerParticle("heart");
            }
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.35,
    });

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [catState, ballState, triggerParticle]);

  // --- 3. Autonomous Yarn Ball Spawner ---
  const spawnYarnBall = useCallback((customX?: number) => {
    const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1000;
    const minX = 40;
    const maxX = Math.max(minX + 200, screenWidth - 140);

    // Calculate spawn position
    let targetX = customX;
    if (targetX === undefined) {
      const offset = direction === "right" ? 220 : -220;
      targetX = Math.min(Math.max(posX + offset, minX), maxX);
    }

    setBallX(targetX);
    setBallState("appearing");
    setBallKicks(0);

    // Cat notices the ball
    setCatState("surprised");
    triggerParticle("question");
    setMessage({ text: BALL_MESSAGES[0] });
    setIsBubbleOpen(true);

    setTimeout(() => {
      const newDir = targetX! > posX ? "right" : "left";
      setDirection(newDir);
      setCatState("run");
      setBallState("rolling");
    }, 600);
  }, [direction, posX, triggerParticle]);

  // Random autonomous ball spawn interval (every 40s if inactive)
  useEffect(() => {
    if (isMinimized) return;
    const timer = setInterval(() => {
      if (ballState === "hidden" && catState === "walk" && Math.random() < 0.35) {
        spawnYarnBall();
      }
    }, 35000);
    return () => clearInterval(timer);
  }, [ballState, catState, isMinimized, spawnYarnBall]);

  // --- 4. Main Movement Engine & State Machine ---
  useEffect(() => {
    if (isMinimized) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
      const minX = 30;
      const maxX = Math.max(minX + 200, screenWidth - 140);

      // Check AFK sleep trigger (18s inactivity)
      if (
        now - lastActivityTimeRef.current > 18000 &&
        catState !== "sleep" &&
        ballState === "hidden" &&
        !isInteractingRef.current
      ) {
        setCatState("sleep");
        setMessage({ text: "Zzz... (Cat is taking a quick nap) 💤" });
        return;
      }

      // If Cat is in static animation state, skip position updates
      if (
        catState === "sleep" ||
        catState === "sit" ||
        catState === "stretch" ||
        catState === "investigate" ||
        catState === "surprised" ||
        catState === "play"
      ) {
        return;
      }

      // --- A. Ball Chasing Mode ---
      if (ballState !== "hidden" && ballState !== "disappearing") {
        const speed = isTurboMode ? 10 : 7;
        const dist = ballX - posX;

        // Cat catches ball!
        if (Math.abs(dist) < 26) {
          if (ballKicks < 3) {
            // Ball escapes/bounces forward!
            const escapeDist = (Math.random() * 100 + 100) * (direction === "right" ? 1 : -1);
            const nextBallX = Math.min(Math.max(ballX + escapeDist, minX), maxX);

            setBallState("escaping");
            setBallX(nextBallX);
            setBallKicks((k) => k + 1);

            setCatState("jump");
            triggerParticle(isTurboMode ? "zap" : "heart");
            setMessage({ text: BALL_MESSAGES[Math.min(ballKicks + 1, BALL_MESSAGES.length - 1)] });

            // Resume chase after jump
            setTimeout(() => {
              setDirection(nextBallX > posX ? "right" : "left");
              setCatState("run");
              setBallState("rolling");
            }, 500);
          } else {
            // Cat fully catches ball & plays!
            setBallState("caught");
            setCatState("play");
            triggerParticle("heart");
            setMessage({ text: "Caught it! Purr... 🧶❤️" });

            setTimeout(() => {
              setBallState("disappearing");
              setTimeout(() => {
                setBallState("hidden");
                setCatState("walk");
                setMessage(ROAMING_MESSAGES[Math.floor(Math.random() * ROAMING_MESSAGES.length)]);
              }, 600);
            }, 1800);
          }
          return;
        }

        // Run towards ball
        setWalkStep((s) => (s + 1) % 4);
        setPosX((prevX) => {
          if (dist > 0) {
            setDirection("right");
            return Math.min(prevX + speed, maxX);
          } else {
            setDirection("left");
            return Math.max(prevX - speed, minX);
          }
        });
        return;
      }

      // --- B. Standard Roaming Mode ---
      const moveSpeed = isTurboMode ? 7 : catState === "run" ? 5 : 3;

      // Random Idle Behavior Chance
      if (Math.random() < 0.012 && catState === "walk") {
        const rand = Math.random();
        if (rand < 0.4) {
          setCatState("sit");
          setTimeout(() => setCatState("walk"), 3000);
        } else if (rand < 0.75) {
          setCatState("stretch");
          setTimeout(() => setCatState("walk"), 2500);
        } else {
          setCatState("jump");
          setTimeout(() => setCatState("walk"), 600);
        }
        return;
      }

      // Update Walking Step
      setWalkStep((s) => (s + 1) % 4);

      setPosX((prevX) => {
        if (direction === "right") {
          if (prevX >= maxX) {
            // Screen edge behavior
            if (Math.random() < 0.4) {
              setCatState("investigate");
              setTimeout(() => {
                setDirection("left");
                setCatState("walk");
              }, 1500);
              return prevX;
            }
            setDirection("left");
            return prevX - moveSpeed;
          }
          return prevX + moveSpeed;
        } else {
          if (prevX <= minX) {
            if (Math.random() < 0.4) {
              setCatState("investigate");
              setTimeout(() => {
                setDirection("right");
                setCatState("walk");
              }, 1500);
              return prevX;
            }
            setDirection("right");
            return prevX + moveSpeed;
          }
          return prevX - moveSpeed;
        }
      });
    }, 45);

    return () => clearInterval(interval);
  }, [direction, catState, ballState, ballX, ballKicks, isTurboMode, isMinimized, triggerParticle, spawnYarnBall]);

  // --- 5. Easter Egg & Click Handler ---
  const handleCatClick = () => {
    lastActivityTimeRef.current = Date.now();
    const now = Date.now();

    // Check Easter Egg rapid clicks (5 clicks in 2.5s)
    const updatedClicks = [...clickTimestamps.filter((t) => now - t < 2500), now];
    setClickTimestamps(updatedClicks);

    if (updatedClicks.length >= 5 && !isTurboMode) {
      setIsTurboMode(true);
      setCatState("turbo");
      triggerParticle("zap");
      setMessage({ text: "⚡ TURBO SECRET UNLOCKED! Speed 2.5x!" });
      setIsBubbleOpen(true);

      setTimeout(() => {
        setIsTurboMode(false);
        setCatState("walk");
      }, 8000);
      return;
    }

    // Normal Click Interaction
    if (ballState === "hidden") {
      spawnYarnBall();
    } else {
      triggerParticle("heart");
      setCatState("jump");
      setMessage({ text: "Purr! 🐾" });
      setIsBubbleOpen(true);
      setTimeout(() => setCatState("walk"), 1000);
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
          setCatState("walk");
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

  // Leg Offsets calculation per state
  const isMoving = catState === "walk" || catState === "run" || catState === "turbo";
  const legFrequency = catState === "turbo" ? 9 : catState === "run" ? 7 : 5;
  const leg1Offset = isMoving ? (walkStep % 2 === 0 ? legFrequency : -legFrequency) : 0;
  const leg2Offset = isMoving ? (walkStep % 2 === 0 ? -legFrequency : legFrequency) : 0;

  return (
    <>
      {/* Dynamic Animated Yarn Ball */}
      <AnimatePresence>
        {ballState !== "hidden" && (
          <motion.div
            initial={{ scale: 0, y: -20, opacity: 0 }}
            animate={{
              scale: ballState === "disappearing" ? 0 : 1,
              x: ballX,
              y: ballState === "escaping" || ballState === "bouncing" ? [0, -16, 0] : 0,
              rotate: ballX * 4,
              opacity: ballState === "disappearing" ? 0 : 1,
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="fixed bottom-4 z-[9998] flex items-center justify-center cursor-pointer pointer-events-auto"
            onClick={() => spawnYarnBall(ballX + (direction === "right" ? 150 : -150))}
            title="Click to kick ball!"
          >
            <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#d97706] to-[#f5a524] shadow-[0_0_15px_rgba(245,165,36,0.7)] border border-white/50">
              <span className="text-sm">🧶</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Cat Character Container */}
      <div
        id="cat-mascot-container"
        className="fixed bottom-3 z-[9999] pointer-events-none select-none transition-all duration-75"
        style={{ transform: `translateX(${posX}px)` }}
      >
        {/* Floating Particles (Heart / Zap / Question) */}
        <AnimatePresence>
          {showParticle && (
            <motion.div
              initial={{ opacity: 1, y: 0, scale: 0.8 }}
              animate={{ opacity: 0, y: -45, scale: 1.3 }}
              exit={{ opacity: 0 }}
              className="absolute -top-7 left-6 flex items-center gap-1 font-bold text-xs text-[#f5a524] bg-black/90 px-2.5 py-0.5 rounded-full border border-[#f5a524]/60 shadow-lg backdrop-blur"
            >
              {showParticle === "heart" && <Heart size={12} className="fill-[#f5a524] text-[#f5a524]" />}
              {showParticle === "zap" && <Zap size={12} className="fill-[#f5a524] text-[#f5a524]" />}
              {showParticle === "question" && <HelpCircle size={12} className="text-[#f5a524]" />}
              <span>
                {showParticle === "heart"
                  ? "Purr! 🐾"
                  : showParticle === "zap"
                  ? "TURBO ⚡"
                  : "Huh? 🧶"}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Speech Bubble */}
        <AnimatePresence mode="wait">
          {isBubbleOpen && (
            <motion.div
              key={message.text}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -5, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto absolute -top-26 -left-10 z-[9999] w-64 rounded-2xl border-2 border-[#f5a524]/60 bg-[#0f0f18]/95 p-3 shadow-[0_10px_30px_rgba(245,165,36,0.25)] backdrop-blur-xl"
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
                    {message.text}
                  </p>
                  {message.action && (
                    <button
                      type="button"
                      onClick={() => scrollToSection(message.action!)}
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#f5a524] hover:underline font-bold"
                    >
                      {message.label || "Check it out"} <ArrowRight size={10} />
                    </button>
                  )}
                  {ballState === "hidden" && (
                    <button
                      type="button"
                      onClick={() => spawnYarnBall()}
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

        {/* Cat SVG Vector Artwork */}
        <motion.div
          className="pointer-events-auto cursor-pointer relative group"
          onClick={handleCatClick}
          animate={{
            y: catState === "jump" ? [-22, 0] : 0,
            rotate: isTurboMode ? [0, 360] : 0,
          }}
          transition={{ duration: isTurboMode ? 0.6 : 0.3 }}
          title="Click cat to interact or activate secret turbo mode!"
        >
          {/* Turbo Glow Aura */}
          {isTurboMode && (
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#f5a524] via-[#ef4444] to-[#3b82f6] opacity-75 blur-md animate-pulse" />
          )}

          <svg width="76" height="54" viewBox="0 0 76 54">
            {/* Symmetrical Left/Right Orientation SVG Group */}
            <g
              transform={
                direction === "left"
                  ? "translate(76, 0) scale(-1, 1)"
                  : "translate(0, 0)"
              }
            >
              {/* Shadow */}
              <ellipse cx="38" cy="50" rx="26" ry="3.5" fill="rgba(0,0,0,0.5)" />

              {/* Wagging / Pouncing Tail */}
              <motion.path
                d="M 16 34 Q 4 20 10 8"
                fill="none"
                stroke="#f5a524"
                strokeWidth="5"
                strokeLinecap="round"
                animate={{
                  d:
                    catState === "sleep"
                      ? ["M 16 34 Q 10 38 6 36"]
                      : [
                          "M 16 34 Q 4 20 10 8",
                          "M 16 34 Q 2 26 6 12",
                          "M 16 34 Q 4 20 10 8",
                        ],
                }}
                transition={{
                  duration: isTurboMode ? 0.3 : 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Cat Body (Stretching & Sitting variations) */}
              <ellipse
                cx="34"
                cy={catState === "sit" ? "36" : "34"}
                rx={catState === "stretch" ? "22" : "20"}
                ry={catState === "stretch" ? "10" : "13"}
                fill="#f5a524"
                stroke="#d97706"
                strokeWidth="2"
              />
              <ellipse cx="36" cy="36" rx="13" ry="8" fill="#fbbf24" opacity="0.8" />

              {/* Cat Head */}
              <circle
                cx={catState === "investigate" ? "56" : "54"}
                cy={catState === "sit" ? "26" : "24"}
                r="14"
                fill="#f5a524"
                stroke="#d97706"
                strokeWidth="2"
              />

              {/* Ears */}
              <polygon points="44,15 48,2 54,14" fill="#d97706" />
              <polygon points="46,14 49,5 52,13" fill="#fef3c7" />

              <polygon points="55,14 61,2 65,16" fill="#d97706" />
              <polygon points="57,14 61,5 63,15" fill="#fef3c7" />

              {/* Eyes System (Open, Sleeping, Surprised) */}
              {catState === "sleep" ? (
                /* Closed Sleeping Eyes */
                <g stroke="#0f172a" strokeWidth="2" strokeLinecap="round">
                  <path d="M 54 22 Q 56 25 58 22" />
                  <path d="M 61 22 Q 63 25 65 22" />
                </g>
              ) : (
                /* Wide Open Cute Eyes */
                <g>
                  <circle cx="56" cy="22" r={catState === "surprised" ? "4.5" : "3.5"} fill="#ffffff" />
                  <circle cx="63" cy="22" r={catState === "surprised" ? "4.5" : "3.5"} fill="#ffffff" />
                  <circle cx="57" cy="22" r="2" fill="#0f172a" />
                  <circle cx="64" cy="22" r="2" fill="#0f172a" />
                  <circle cx="56.5" cy="21" r="0.8" fill="#ffffff" />
                  <circle cx="63.5" cy="21" r="0.8" fill="#ffffff" />
                </g>
              )}

              {/* Pink Nose */}
              <polygon points="59,25 61,25 60,26.5" fill="#ef4444" />

              {/* White Whiskers */}
              <line x1="62" y1="25" x2="74" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="62" y1="26" x2="74" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="25" x2="42" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="26" x2="42" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

              {/* Legs (Animated per CatState) */}
              {catState === "sit" || catState === "sleep" ? (
                /* Tuck-in Tucked Legs */
                <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
                  <line x1="48" y1="46" x2="48" y2="50" />
                  <line x1="52" y1="46" x2="52" y2="50" />
                  <line x1="22" y1="46" x2="22" y2="50" />
                  <line x1="26" y1="46" x2="26" y2="50" />
                </g>
              ) : (
                /* Walking / Running Stride Legs */
                <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
                  <line x1="48" y1="44" x2={48 + leg1Offset} y2="50" />
                  <line x1="52" y1="44" x2={52 + leg2Offset} y2="50" />
                  <line x1="22" y1="44" x2={22 + leg2Offset} y2="50" />
                  <line x1="26" y1="44" x2={26 + leg1Offset} y2="50" />
                </g>
              )}
            </g>
          </svg>
        </motion.div>
      </div>
    </>
  );
}
