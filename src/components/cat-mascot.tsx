"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  X,
  ArrowRight,
  Heart,
  Zap,
  HelpCircle,
  Volume2,
  VolumeX,
  Fish,
  Lightbulb,
  Flame,
} from "lucide-react";

// --- Types & Interfaces ---
type CatState =
  | "idle"
  | "walk"
  | "run"
  | "sit"
  | "stretch"
  | "jump"
  | "pounce"
  | "play"
  | "sleep"
  | "eating"
  | "held"
  | "revenge"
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

// --- Dynamic Dialogue Banks ---
const CURSOR_MESSAGES = [
  "Meow! 👋 Looking at me?",
  "Hey there! Curious about Umar's work?",
  "I see your cursor! 🐾",
  "Wanna play with my yarn ball? 🧶",
];

const BALL_MESSAGES = [
  "Ooh! A yarn ball! 🧶",
  "Chasing it down! 💨",
  "Pounce! Paw kick! 🐾",
  "Boing! What a bounce! ⚽",
  "Purr... caught it! ❤️",
];

const TRIVIA_MESSAGES = [
  "💡 Umar built 32 screens for the SmartMart flagship app!",
  "💡 Tech Stack: Next.js 16, React Native bare CLI, Node.js 22 & MongoDB!",
  "💡 Umar achieved an 8.61 CGPA in Software Engineering!",
  "💡 Umar is available for Full-Time, Contract, & Mobile Consulting roles!",
];

const SECTION_MESSAGES: Record<string, string> = {
  projects: "Ooh... Umar built these flagship apps! 🚀",
  skills: "That's a lot of technologies in Umar's stack! ⚡",
  about: "Want to know more about my developer human? 👤",
  contact: "You should probably hire Umar today! 💼",
};

// --- Web Audio Synthesizer (0 External MP3 Files) ---
function playWebAudioSound(type: "meow" | "bounce" | "eat" | "turbo" | "angry", isMuted: boolean) {
  if (isMuted || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === "meow") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(750, ctx.currentTime + 0.15);
      osc.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === "angry") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(650, ctx.currentTime + 0.2);
      osc.frequency.linearRampToValueAtTime(400, ctx.currentTime + 0.4);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === "bounce") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.12);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } else if (type === "eat") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.setValueAtTime(800, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } else if (type === "turbo") {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.2);
      });
    }
  } catch {
    // Audio Context not allowed prior to user interaction
  }
}

function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning! Ready to explore Umar's work? ☀️";
  if (hour < 18) return "Good afternoon! Looking for React Native & Web expertise? 🚀";
  return "Late night coding session? Umar's available for hire! 🌙";
}

export function CatMascot() {
  // --- Cat Physics & Motion ---
  const [posX, setPosX] = useState(80);
  const [posY, setPosY] = useState(0);
  const [catScaleX, setCatScaleX] = useState(1);
  const [catScaleY, setCatScaleY] = useState(1);
  const [direction, setDirection] = useState<Direction>("right");
  const [catState, setCatState] = useState<CatState>("walk");
  const [walkStep, setWalkStep] = useState(0);

  // Eye & Pupil Tracking State
  const [isBlinking, setIsBlinking] = useState(false);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  // --- Ball Physics Engine ---
  const [ballState, setBallState] = useState<BallState>("hidden");
  const [ballX, setBallX] = useState(0);
  const [ballY, setBallY] = useState(0);
  const [ballRotation, setBallRotation] = useState(0);
  const [ballKicks, setBallKicks] = useState(0);

  // --- Fish Treat State ---
  const [fish, setFish] = useState<{ active: boolean; x: number }>({
    active: false,
    x: 0,
  });

  // --- Drag & Drop State ---
  const [isDragging, setIsDragging] = useState(false);
  const [isRevengeMode, setIsRevengeMode] = useState(false);

  // --- Petting & Friendship Stats ---
  const [petCount, setPetCount] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Physics Velocity & Position Vectors
  const ballPhysicsRef = useRef({ vx: 0, vy: 0, x: 0, y: 0, rotation: 0 });
  const catPhysicsRef = useRef({ vx: 0, vy: 0, x: 80, y: 0 });
  const mousePosRef = useRef({ x: 100, y: 100 });
  const revengeStepRef = useRef(0);

  // UI & Dialogue States
  const [message, setMessage] = useState<SpeechMessage>(() => ({
    text: "Welcome to Umar's Portfolio! 🚀",
  }));
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showParticle, setShowParticle] = useState<"heart" | "zap" | "question" | "fish" | "angry" | null>(null);

  // Time greeting after mount to avoid hydration mismatch
  useEffect(() => {
    setMessage({ text: getTimeGreeting() });
  }, []);

  // Easter Egg State
  const [clickTimestamps, setClickTimestamps] = useState<number[]>([]);
  const [isTurboMode, setIsTurboMode] = useState(false);

  // Tracking Refs
  const lastSectionRef = useRef<string>("");
  const sectionCooldownRef = useRef<number>(0);
  const cursorReactionCooldownRef = useRef<number>(0);
  const lastActivityTimeRef = useRef<number>(0);
  const isInteractingRef = useRef<boolean>(false);

  // Helper to trigger particles
  const triggerParticle = useCallback((type: "heart" | "zap" | "question" | "fish" | "angry") => {
    setShowParticle(type);
    setTimeout(() => setShowParticle(null), 1400);
  }, []);

  // Periodic Eye Blinking Effect
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      if (Math.random() < 0.4 && catState !== "sleep") {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 160);
      }
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, [catState]);

  // Trigger Playful Revenge Mode (after cat is dropped!)
  const triggerRevengeMode = useCallback(() => {
    setIsRevengeMode(true);
    setCatState("revenge");
    triggerParticle("angry");
    playWebAudioSound("angry", isMuted);
    setMessage({ text: "Hey! You dropped me! 😾 Now I'm coming for your cursor!" });
    setIsBubbleOpen(true);

    setTimeout(() => {
      setIsRevengeMode(false);
      setCatState("stretch");
      triggerParticle("heart");
      setMessage({ text: "Whew! Okay, we're even now... purr! 🐾" });
      setTimeout(() => setCatState("walk"), 1600);
    }, 8000);
  }, [isMuted, triggerParticle]);

  // --- 1. Cursor & AFK Activity Tracking ---
  useEffect(() => {
    lastActivityTimeRef.current = Date.now();

    const handleActivity = () => {
      lastActivityTimeRef.current = Date.now();
      if (catState === "sleep") {
        setCatState("stretch");
        setMessage({ text: "Yawn... I'm awake! 🐾", action: null });
        setTimeout(() => setCatState("walk"), 1800);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleActivity();
      mousePosRef.current = { x: e.clientX, y: e.clientY };

      if (isDragging) return;

      // Eye Pupil Tracking towards Cursor
      const catElement = document.getElementById("cat-mascot-container");
      if (catElement && catState !== "sleep") {
        const rect = catElement.getBoundingClientRect();
        const catCenterX = rect.left + rect.width / 2;
        const catCenterY = rect.top + rect.height / 2;
        const dx = e.clientX - catCenterX;
        const dy = e.clientY - catCenterY;
        const dist = Math.hypot(dx, dy);

        if (dist > 0) {
          const clampedX = Math.max(-1.5, Math.min(1.5, (dx / dist) * 1.5));
          const clampedY = Math.max(-1.5, Math.min(1.5, (dy / dist) * 1.5));
          setPupilOffset({ x: clampedX, y: clampedY });
        }

        // Trigger Cursor Interaction
        const now = Date.now();
        if (
          dist < 130 &&
          now - cursorReactionCooldownRef.current > 12000 &&
          catState !== "turbo" &&
          !isRevengeMode &&
          ballState === "hidden" &&
          !fish.active
        ) {
          cursorReactionCooldownRef.current = now;
          const newDir = e.clientX < catCenterX ? "left" : "right";
          setDirection(newDir);
          setCatState("investigate");
          triggerParticle("question");
          playWebAudioSound("meow", isMuted);

          const randomMsg = CURSOR_MESSAGES[Math.floor(Math.random() * CURSOR_MESSAGES.length)];
          setMessage({ text: randomMsg });
          setIsBubbleOpen(true);

          setTimeout(() => {
            if (!isRevengeMode) setCatState("walk");
          }, 2000);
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
  }, [catState, ballState, fish.active, isDragging, isRevengeMode, isMuted, triggerParticle]);

  // --- 2. Section Scroll Observer ---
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
            !isRevengeMode &&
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
  }, [catState, ballState, isRevengeMode, triggerParticle]);

  // --- 3. Physics Impulse Launcher for Yarn Ball ---
  const launchYarnBall = useCallback((targetX?: number, impulseX?: number, impulseY?: number) => {
    const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1000;
    const minX = 40;
    const maxX = Math.max(minX + 200, screenWidth - 140);

    const currentCatX = catPhysicsRef.current.x;

    let finalTargetX = targetX;
    if (finalTargetX === undefined) {
      const offset = direction === "right" ? 220 : -220;
      finalTargetX = Math.min(Math.max(currentCatX + offset, minX), maxX);
    }

    const initVx = impulseX ?? (finalTargetX > currentCatX ? 8 : -8);
    const initVy = impulseY ?? (Math.random() * 4 + 10);

    ballPhysicsRef.current = {
      x: finalTargetX,
      y: 15,
      vx: initVx,
      vy: initVy,
      rotation: 0,
    };

    setBallX(finalTargetX);
    setBallY(15);
    setBallState("bouncing");
    setBallKicks(0);

    setCatState("surprised");
    triggerParticle("question");
    playWebAudioSound("bounce", isMuted);
    setMessage({ text: BALL_MESSAGES[0] });
    setIsBubbleOpen(true);

    setTimeout(() => {
      const newDir = finalTargetX! > currentCatX ? "right" : "left";
      setDirection(newDir);
      setCatState("run");
    }, 450);
  }, [direction, isMuted, triggerParticle]);

  // --- 4. Feed Fish Snack Feature ---
  const feedFishSnack = useCallback(() => {
    const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1000;
    const currentCatX = catPhysicsRef.current.x;
    const fishTargetX = direction === "right"
      ? Math.min(currentCatX + 160, screenWidth - 120)
      : Math.max(currentCatX - 160, 40);

    setFish({ active: true, x: fishTargetX });
    setCatState("surprised");
    triggerParticle("fish");
    setMessage({ text: "Ooh! A yummy fish snack! 🐟" });
    setIsBubbleOpen(true);

    setTimeout(() => {
      setDirection(fishTargetX > currentCatX ? "right" : "left");
      setCatState("run");
    }, 400);
  }, [direction, triggerParticle]);

  // --- 5. Ask Developer Trivia Feature ---
  const showTriviaFact = useCallback(() => {
    const randomTrivia = TRIVIA_MESSAGES[Math.floor(Math.random() * TRIVIA_MESSAGES.length)];
    setMessage({ text: randomTrivia });
    setIsBubbleOpen(true);
    triggerParticle("zap");
    playWebAudioSound("meow", isMuted);
  }, [isMuted, triggerParticle]);

  // Random autonomous ball spawn
  useEffect(() => {
    if (isMinimized || isDragging || isRevengeMode) return;
    const timer = setInterval(() => {
      if (ballState === "hidden" && catState === "walk" && !fish.active && Math.random() < 0.35) {
        launchYarnBall();
      }
    }, 35000);
    return () => clearInterval(timer);
  }, [ballState, catState, fish.active, isDragging, isRevengeMode, isMinimized, launchYarnBall]);

  // Trigger Cat Jump Physics
  const triggerCatJump = useCallback((jumpHeight = 12) => {
    catPhysicsRef.current.vy = jumpHeight;
    if (!isRevengeMode) setCatState("jump");
    setCatScaleX(0.85);
    setCatScaleY(1.2);
    setTimeout(() => {
      setCatScaleX(1);
      setCatScaleY(1);
    }, 200);
  }, [isRevengeMode]);

  // --- 6. Pointer Pick-Up / Drag & Drop Handler ---
  const handlePointerDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (isMinimized) return;

    setIsDragging(true);
    isInteractingRef.current = true;
    setCatState("held");
    setMessage({ text: "Whoa! You lifted me up! 🙀 Put me down!" });
    setIsBubbleOpen(true);
    triggerParticle("question");
    playWebAudioSound("meow", isMuted);

    const startPointerX = e.clientX;
    const startPointerY = e.clientY;
    const initialCatX = catPhysicsRef.current.x;
    const initialCatY = catPhysicsRef.current.y;

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaX = moveEvent.clientX - startPointerX;
      const deltaY = startPointerY - moveEvent.clientY; // Invert Y as screen Y goes downwards

      const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
      const minX = 20;
      const maxX = Math.max(minX + 200, screenWidth - 140);

      const newX = Math.min(Math.max(initialCatX + deltaX, minX), maxX);
      const newY = Math.max(0, initialCatY + deltaY);

      catPhysicsRef.current.x = newX;
      catPhysicsRef.current.y = newY;

      setPosX(newX);
      setPosY(newY);

      if (deltaX > 2) setDirection("right");
      else if (deltaX < -2) setDirection("left");
    };

    const handlePointerUp = () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      setIsDragging(false);
      isInteractingRef.current = false;

      // Release with gravity drop physics
      catPhysicsRef.current.vy = -2;

      if (catPhysicsRef.current.y > 15) {
        triggerRevengeMode();
      } else {
        setCatState("walk");
      }
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  // --- 7. Real-Time 30ms Physics Engine Loop ---
  useEffect(() => {
    if (isMinimized || isDragging) return;

    const physicsInterval = setInterval(() => {
      const now = Date.now();
      const screenWidth = typeof window !== "undefined" ? window.innerWidth : 1200;
      const minX = 30;
      const maxX = Math.max(minX + 200, screenWidth - 140);

      const bRef = ballPhysicsRef.current;
      const cRef = catPhysicsRef.current;

      // Ball Physics
      if (ballState !== "hidden" && ballState !== "disappearing") {
        if (bRef.y > 0 || bRef.vy !== 0) {
          bRef.vy -= 1.1;
          bRef.y += bRef.vy;

          if (bRef.y <= 0) {
            bRef.y = 0;
            if (Math.abs(bRef.vy) > 2) {
              bRef.vy = -bRef.vy * 0.65;
              bRef.vx *= 0.88;
              playWebAudioSound("bounce", isMuted);
            } else {
              bRef.vy = 0;
            }
          }
        }

        if (bRef.y === 0) bRef.vx *= 0.94;
        else bRef.vx *= 0.98;

        bRef.x += bRef.vx;
        bRef.rotation += bRef.vx * 12;

        if (bRef.x >= maxX) {
          bRef.x = maxX;
          bRef.vx = -bRef.vx * 0.7;
        } else if (bRef.x <= minX) {
          bRef.x = minX;
          bRef.vx = -bRef.vx * 0.7;
        }

        setBallX(bRef.x);
        setBallY(Math.max(0, bRef.y));
        setBallRotation(bRef.rotation);
      }

      // Cat Gravity & Drop Physics
      if (cRef.y > 0 || cRef.vy !== 0) {
        cRef.vy -= 1.2;
        cRef.y += cRef.vy;

        if (cRef.y <= 0) {
          cRef.y = 0;
          cRef.vy = 0;
          setCatScaleX(1.2);
          setCatScaleY(0.8);
          setTimeout(() => {
            setCatScaleX(1);
            setCatScaleY(1);
          }, 140);
        }

        setPosY(Math.max(0, cRef.y));
      }

      // --- Playful Revenge Mode: Parkour Cursor Chase ---
      if (isRevengeMode) {
        revengeStepRef.current += 1;
        const targetX = mousePosRef.current.x;
        const dist = targetX - cRef.x;
        const speed = 9.5;

        // Turn towards cursor
        const targetDir = dist > 0 ? "right" : "left";
        setDirection(targetDir);

        // Frequent agility jumps during chase
        if (revengeStepRef.current % 32 === 0 && cRef.y === 0) {
          triggerCatJump(Math.random() * 5 + 11);
          playWebAudioSound("bounce", isMuted);
        }

        // Close to cursor leap
        if (Math.abs(dist) < 40 && cRef.y === 0) {
          triggerCatJump(14);
          triggerParticle("angry");
        }

        setWalkStep((s) => (s + 1) % 4);
        cRef.vx = cRef.vx * 0.6 + (dist > 0 ? speed : -speed) * 0.4;
        cRef.x = Math.min(Math.max(cRef.x + cRef.vx, minX), maxX);
        setPosX(cRef.x);
        return;
      }

      // Fish Eating Physics
      if (fish.active && catState !== "eating") {
        const fishDist = fish.x - cRef.x;
        if (Math.abs(fishDist) < 22) {
          setCatState("eating");
          triggerParticle("heart");
          playWebAudioSound("eat", isMuted);
          setMessage({ text: "Nom nom nom! Yummy fish! 🐟❤️" });

          setTimeout(() => {
            setFish({ active: false, x: 0 });
            setCatState("walk");
            setPetCount((p) => p + 1);
            setMessage({ text: "Purr... Thank you for the treat! 🐾" });
          }, 1800);
          return;
        }

        setWalkStep((s) => (s + 1) % 4);
        const targetDir = fishDist > 0 ? "right" : "left";
        setDirection(targetDir);
        cRef.x += fishDist > 0 ? 6 : -6;
        setPosX(cRef.x);
        return;
      }

      // AFK Check
      if (
        now - lastActivityTimeRef.current > 18000 &&
        catState !== "sleep" &&
        ballState === "hidden" &&
        !fish.active &&
        !isInteractingRef.current
      ) {
        setCatState("sleep");
        setMessage({ text: "Zzz... (Cat is taking a quick nap) 💤" });
        return;
      }

      if (
        catState === "sleep" ||
        catState === "sit" ||
        catState === "stretch" ||
        catState === "eating" ||
        catState === "investigate" ||
        catState === "surprised" ||
        catState === "play"
      ) {
        return;
      }

      // Cat & Ball Collision
      if (ballState !== "hidden" && ballState !== "disappearing") {
        const dist = bRef.x - cRef.x;
        const speed = isTurboMode ? 10 : 7.5;

        if (Math.abs(dist) < 28 && Math.abs(cRef.y - bRef.y) < 30) {
          if (ballKicks < 3) {
            const kickDir = direction === "right" ? 1 : -1;
            bRef.vx = kickDir * (Math.random() * 5 + 9);
            bRef.vy = Math.random() * 5 + 8;
            setBallState("bouncing");
            setBallKicks((k) => k + 1);

            triggerCatJump(10);
            triggerParticle(isTurboMode ? "zap" : "heart");
            playWebAudioSound("bounce", isMuted);
            setMessage({ text: BALL_MESSAGES[Math.min(ballKicks + 1, BALL_MESSAGES.length - 1)] });

            setTimeout(() => {
              setDirection(bRef.x > cRef.x ? "right" : "left");
              setCatState("run");
            }, 350);
          } else {
            bRef.vx = 0;
            bRef.vy = 0;
            setBallState("caught");
            setCatState("play");
            triggerParticle("heart");
            playWebAudioSound("meow", isMuted);
            setMessage({ text: "Caught it! Purr... 🧶❤️" });

            setTimeout(() => {
              setBallState("disappearing");
              setTimeout(() => {
                setBallState("hidden");
                setCatState("walk");
              }, 600);
            }, 1800);
          }
          return;
        }

        setWalkStep((s) => (s + 1) % 4);
        const targetDir = dist > 0 ? "right" : "left";
        setDirection(targetDir);

        const targetVx = dist > 0 ? speed : -speed;
        cRef.vx = cRef.vx * 0.7 + targetVx * 0.3;
        cRef.x = Math.min(Math.max(cRef.x + cRef.vx, minX), maxX);
        setPosX(cRef.x);
        return;
      }

      // Standard Roaming
      const moveSpeed = isTurboMode ? 7 : catState === "run" ? 5 : 3;

      if (Math.random() < 0.012 && catState === "walk") {
        const rand = Math.random();
        if (rand < 0.4) {
          setCatState("sit");
          setTimeout(() => setCatState("walk"), 3000);
        } else if (rand < 0.75) {
          setCatState("stretch");
          setTimeout(() => setCatState("walk"), 2500);
        } else {
          triggerCatJump(11);
          setTimeout(() => setCatState("walk"), 600);
        }
        return;
      }

      setWalkStep((s) => (s + 1) % 4);

      if (direction === "right") {
        if (cRef.x >= maxX) {
          if (Math.random() < 0.4) {
            setCatState("investigate");
            setTimeout(() => {
              setDirection("left");
              setCatState("walk");
            }, 1500);
          } else {
            setDirection("left");
          }
        } else {
          cRef.x += moveSpeed;
        }
      } else {
        if (cRef.x <= minX) {
          if (Math.random() < 0.4) {
            setCatState("investigate");
            setTimeout(() => {
              setDirection("right");
              setCatState("walk");
            }, 1500);
          } else {
            setDirection("right");
          }
        } else {
          cRef.x -= moveSpeed;
        }
      }

      setPosX(cRef.x);
    }, 35);

    return () => clearInterval(physicsInterval);
  }, [direction, catState, ballState, ballKicks, fish.active, fish.x, isDragging, isRevengeMode, isTurboMode, isMinimized, isMuted, triggerParticle, triggerCatJump, launchYarnBall]);

  // Easter Egg & Click Handler
  const handleCatClick = () => {
    if (isDragging) return;

    lastActivityTimeRef.current = Date.now();
    const now = Date.now();

    setPetCount((p) => p + 1);
    playWebAudioSound("meow", isMuted);

    const updatedClicks = [...clickTimestamps.filter((t) => now - t < 2500), now];
    setClickTimestamps(updatedClicks);

    if (updatedClicks.length >= 5 && !isTurboMode) {
      setIsTurboMode(true);
      setCatState("turbo");
      triggerParticle("zap");
      playWebAudioSound("turbo", isMuted);
      setMessage({ text: "⚡ TURBO SECRET UNLOCKED! Speed 2.5x!" });
      setIsBubbleOpen(true);

      setTimeout(() => {
        setIsTurboMode(false);
        setCatState("walk");
      }, 8000);
      return;
    }

    if (ballState === "hidden" && !fish.active && !isRevengeMode) {
      launchYarnBall();
    } else {
      triggerParticle("heart");
      triggerCatJump(12);
      setMessage({ text: "Purr! 🐾 (Petted " + (petCount + 1) + " times!)" });
      setIsBubbleOpen(true);
      setTimeout(() => {
        if (!isRevengeMode) setCatState("walk");
      }, 1000);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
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

  const isMoving = catState === "walk" || catState === "run" || catState === "turbo" || catState === "revenge";
  const legFrequency = isRevengeMode ? 10 : catState === "turbo" ? 9 : catState === "run" ? 7 : 5;
  const leg1Offset = isMoving ? (walkStep % 2 === 0 ? legFrequency : -legFrequency) : 0;
  const leg2Offset = isMoving ? (walkStep % 2 === 0 ? -legFrequency : legFrequency) : 0;

  return (
    <>
      {/* Dynamic Physics-Driven Yarn Ball */}
      <AnimatePresence>
        {ballState !== "hidden" && (
          <div
            className="fixed bottom-4 z-[9998] flex items-center justify-center cursor-pointer pointer-events-auto transition-transform duration-75"
            style={{ transform: `translate(${ballX}px, ${-ballY}px)` }}
            onClick={() => launchYarnBall(ballX + (direction === "right" ? 160 : -160), direction === "right" ? 10 : -10, 10)}
            title="Click to kick ball!"
          >
            <div
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#d97706] to-[#f5a524] shadow-[0_0_15px_rgba(245,165,36,0.7)] border border-white/50"
              style={{ transform: `rotate(${ballRotation}deg)` }}
            >
              <span className="text-sm select-none">🧶</span>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Fish Treat on Floor */}
      <AnimatePresence>
        {fish.active && (
          <motion.div
            initial={{ scale: 0, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            className="fixed bottom-4 z-[9998] flex items-center justify-center cursor-pointer pointer-events-auto"
            style={{ left: `${fish.x}px` }}
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr from-cyan-600 to-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.7)] border border-white/50">
              <span className="text-xs select-none animate-pulse">🐟</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Cat Character Container */}
      <div
        id="cat-mascot-container"
        className="fixed bottom-3 z-[9999] pointer-events-none select-none transition-transform duration-75"
        style={{ transform: `translate(${posX}px, ${-posY}px)` }}
      >
        {/* Floating Particle Emotes */}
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
              {showParticle === "fish" && <Fish size={12} className="text-cyan-400" />}
              {showParticle === "angry" && <Flame size={12} className="text-red-500 animate-bounce" />}
              <span>
                {showParticle === "heart"
                  ? "Purr! 🐾"
                  : showParticle === "zap"
                  ? "TURBO ⚡"
                  : showParticle === "fish"
                  ? "Treat! 🐟"
                  : showParticle === "angry"
                  ? "REVENGE! 😾"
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
              className="pointer-events-auto absolute -top-32 -left-10 z-[9999] w-64 rounded-2xl border-2 border-[#f5a524]/60 bg-[#0f0f18]/95 p-3 shadow-[0_10px_30px_rgba(245,165,36,0.25)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-1.5 mb-1.5">
                <span className="font-mono text-[10px] text-[#f5a524] font-bold flex items-center gap-1">
                  🐾 Umar&apos;s Pet Mascot {isRevengeMode ? "· Playful Chase 😾" : petCount > 0 ? `· ${petCount} Pets 💛` : "· Active"}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-muted-foreground hover:text-white p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
                    aria-label={isMuted ? "Unmute Audio" : "Mute Audio"}
                    title={isMuted ? "Unmute Audio" : "Mute Audio"}
                  >
                    {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsMinimized(true)}
                    className="text-muted-foreground hover:text-white p-1.5 min-w-[28px] min-h-[28px] flex items-center justify-center rounded-md hover:bg-white/10 transition-colors"
                    aria-label="Hide pet"
                    title="Hide pet"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Sparkles size={14} className="text-[#f5a524] shrink-0 mt-0.5" />
                <div className="space-y-1.5 pr-1">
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

                  {/* Interactive Minigame Buttons */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => launchYarnBall()}
                      className="font-mono text-[10px] text-[#fbbf24] hover:underline font-semibold flex items-center gap-0.5"
                    >
                      🧶 Play Ball
                    </button>
                    <button
                      type="button"
                      onClick={feedFishSnack}
                      className="font-mono text-[10px] text-cyan-400 hover:underline font-semibold flex items-center gap-0.5"
                    >
                      <Fish size={10} /> Feed Fish
                    </button>
                    <button
                      type="button"
                      onClick={showTriviaFact}
                      className="font-mono text-[10px] text-purple-400 hover:underline font-semibold flex items-center gap-0.5"
                    >
                      <Lightbulb size={10} /> Developer Trivia
                    </button>
                  </div>
                </div>
              </div>

              {/* Pointer Tail */}
              <div className="absolute -bottom-2 left-14 h-3 w-3 rotate-45 border-r-2 border-b-2 border-[#f5a524]/60 bg-[#0f0f18]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cat SVG Vector Artwork with Drag / Drop Pointer Handler */}
        <motion.div
          onPointerDown={handlePointerDown}
          className={`pointer-events-auto cursor-grab active:cursor-grabbing relative group ${
            isDragging ? "cursor-grabbing scale-110" : ""
          }`}
          onClick={handleCatClick}
          style={{ transform: `scale(${catScaleX}, ${catScaleY})` }}
          animate={{ rotate: isTurboMode ? [0, 360] : 0 }}
          transition={{ duration: isTurboMode ? 0.6 : 0.2 }}
          title="Click to pet, or DRAG & DROP the cat around the screen!"
        >
          {isTurboMode && (
            <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-[#f5a524] via-[#ef4444] to-[#3b82f6] opacity-75 blur-md animate-pulse" />
          )}

          <svg width="76" height="54" viewBox="0 0 76 54">
            <g
              transform={
                direction === "left"
                  ? "translate(76, 0) scale(-1, 1)"
                  : "translate(0, 0)"
              }
            >
              {/* Shadow */}
              <ellipse
                cx="38"
                cy="50"
                rx={Math.max(10, 26 - posY * 0.6)}
                ry="3.5"
                fill="rgba(0,0,0,0.5)"
                opacity={Math.max(0.1, 1 - posY * 0.03)}
              />

              {/* Tail */}
              <motion.path
                d="M 16 34 Q 4 20 10 8"
                fill="none"
                stroke={isRevengeMode ? "#ef4444" : "#f5a524"}
                strokeWidth="5"
                strokeLinecap="round"
                animate={{
                  d:
                    catState === "sleep"
                      ? ["M 16 34 Q 10 38 6 36", "M 16 34 Q 10 38 6 36", "M 16 34 Q 10 38 6 36"]
                      : [
                          "M 16 34 Q 4 20 10 8",
                          "M 16 34 Q 2 26 6 12",
                          "M 16 34 Q 4 20 10 8",
                        ],
                }}
                transition={{
                  duration: isTurboMode || isRevengeMode ? 0.25 : 0.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Cat Body */}
              <ellipse
                cx="34"
                cy={catState === "sit" ? "36" : "34"}
                rx={catState === "stretch" ? "22" : "20"}
                ry={catState === "stretch" ? "10" : "13"}
                fill={isRevengeMode ? "#f97316" : "#f5a524"}
                stroke="#d97706"
                strokeWidth="2"
              />
              <ellipse cx="36" cy="36" rx="13" ry="8" fill="#fbbf24" opacity="0.8" />

              {/* Cat Head */}
              <circle
                cx={catState === "investigate" ? "56" : "54"}
                cy={catState === "sit" ? "26" : "24"}
                r="14"
                fill={isRevengeMode ? "#f97316" : "#f5a524"}
                stroke="#d97706"
                strokeWidth="2"
              />

              {/* Ears */}
              <polygon points="44,15 48,2 54,14" fill="#d97706" />
              <polygon points="46,14 49,5 52,13" fill="#fef3c7" />

              <polygon points="55,14 61,2 65,16" fill="#d97706" />
              <polygon points="57,14 61,5 63,15" fill="#fef3c7" />

              {/* Eyes System */}
              {catState === "sleep" ? (
                <g stroke="#0f172a" strokeWidth="2" strokeLinecap="round">
                  <path d="M 54 22 Q 56 25 58 22" />
                  <path d="M 61 22 Q 63 25 65 22" />
                </g>
              ) : isBlinking ? (
                <g stroke="#0f172a" strokeWidth="2" strokeLinecap="round">
                  <line x1="54" y1="22" x2="58" y2="22" />
                  <line x1="61" y1="22" x2="65" y2="22" />
                </g>
              ) : catState === "eating" ? (
                <g stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M 54 23 Q 56 19 58 23" fill="none" />
                  <path d="M 61 23 Q 63 19 65 23" fill="none" />
                </g>
              ) : catState === "held" || catState === "surprised" || isRevengeMode ? (
                /* Wide Surprised / Fierce Eyes */
                <g>
                  <circle cx="56" cy="22" r="4.5" fill="#ffffff" />
                  <circle cx="63" cy="22" r="4.5" fill="#ffffff" />
                  <circle cx="57" cy="22" r="2.2" fill={isRevengeMode ? "#dc2626" : "#0f172a"} />
                  <circle cx="64" cy="22" r="2.2" fill={isRevengeMode ? "#dc2626" : "#0f172a"} />
                  <circle cx="56.5" cy="21" r="0.8" fill="#ffffff" />
                  <circle cx="63.5" cy="21" r="0.8" fill="#ffffff" />
                </g>
              ) : (
                /* Pupil Tracked Cute Eyes */
                <g>
                  <circle cx="56" cy="22" r="3.5" fill="#ffffff" />
                  <circle cx="63" cy="22" r="3.5" fill="#ffffff" />
                  <circle cx={57 + pupilOffset.x} cy={22 + pupilOffset.y} r="2" fill="#0f172a" />
                  <circle cx={64 + pupilOffset.x} cy={22 + pupilOffset.y} r="2" fill="#0f172a" />
                  <circle cx={56.5 + pupilOffset.x} cy={21 + pupilOffset.y} r="0.8" fill="#ffffff" />
                  <circle cx={63.5 + pupilOffset.x} cy={21 + pupilOffset.y} r="0.8" fill="#ffffff" />
                </g>
              )}

              {/* Pink Nose */}
              <polygon points="59,25 61,25 60,26.5" fill="#ef4444" />

              {/* White Whiskers */}
              <line x1="62" y1="25" x2="74" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="62" y1="26" x2="74" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="25" x2="42" y2="23" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
              <line x1="54" y1="26" x2="42" y2="28" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

              {/* Legs */}
              {catState === "held" ? (
                /* Dangling Legs in Mid-Air */
                <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
                  <line x1="48" y1="44" x2="44" y2="52" />
                  <line x1="52" y1="44" x2="56" y2="52" />
                  <line x1="22" y1="44" x2="18" y2="52" />
                  <line x1="26" y1="44" x2="30" y2="52" />
                </g>
              ) : catState === "sit" || catState === "sleep" || catState === "eating" ? (
                <g stroke="#d97706" strokeWidth="4.5" strokeLinecap="round">
                  <line x1="48" y1="46" x2="48" y2="50" />
                  <line x1="52" y1="46" x2="52" y2="50" />
                  <line x1="22" y1="46" x2="22" y2="50" />
                  <line x1="26" y1="46" x2="26" y2="50" />
                </g>
              ) : (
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
