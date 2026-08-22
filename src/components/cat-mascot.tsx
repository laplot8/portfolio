"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Heart,
  Zap,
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
  showBallOption?: boolean;
}

// --- Dynamic Dialogue Banks ---
const WELCOME_MESSAGES = [
  "Meow! 👋 Welcome!",
  "Looking for a dev? 😼",
  "Hey! I'm Umar's cat! 🐾",
  "Welcome to the site! 😸",
  "Hi! Glad you're here! 🐱✨",
];

const ACTIVE_MESSAGES = [
  "Umar builds web & mobile apps! 🚀",
  "Wanna play yarn ball? 🧶",
  "Next.js & React Native expert ⚡",
  "Need a Full-Stack Dev? 💼",
  "Umar achieved an 8.61 CGPA! 🎓",
  "Hire Umar today! 😉",
];

const WAKEUP_MESSAGES = [
  "Still here? Let's explore! 😼",
  "Oh! You're still here! 🐾",
  "Yawn... awake again! 😹",
  "Hey! Glad you stayed! 😸",
  "Just finished my cat nap! 🐱✨",
];

const CURSOR_MESSAGES_DESKTOP = [
  "Meow! 👋 Looking at me?",
  "Curious about Umar's work?",
  "I see your cursor! 🐾",
  "Wanna play yarn ball? 🧶",
];

const CURSOR_MESSAGES_MOBILE = [
  "Meow! 👋 Tapped on me?",
  "Curious about Umar's work?",
  "Hey! Glad you're here! 🐾",
  "Wanna play yarn ball? 🧶",
];

function getCursorMessage(): string {
  const isTouch = typeof window !== "undefined" && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
  const list = isTouch ? CURSOR_MESSAGES_MOBILE : CURSOR_MESSAGES_DESKTOP;
  return list[Math.floor(Math.random() * list.length)];
}

const BALL_MESSAGES = [
  "Ooh! A yarn ball! 🧶",
  "Chasing it down! 💨",
  "Pounce! 🐾",
  "Boing! What a bounce! ⚽",
  "Caught it! Purr... ❤️",
];

const SECTION_MESSAGES: Record<string, string> = {
  projects: "Check out Umar's apps! 🚀",
  skills: "That's a stacked tech stack! ⚡",
  about: "Want to know more about Umar? 👤",
  contact: "Ready to hire Umar? 💼",
};

// --- Web Audio Synthesizer (Shared AudioContext + Autoplay Unlock) ---
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playWebAudioSound(type: "meow" | "bounce" | "turbo" | "angry", isMuted: boolean) {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const t = ctx.currentTime;

    if (type === "meow") {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = "sine";
      osc2.type = "triangle";

      osc1.frequency.setValueAtTime(550, t);
      osc1.frequency.exponentialRampToValueAtTime(950, t + 0.12);
      osc1.frequency.exponentialRampToValueAtTime(600, t + 0.32);

      osc2.frequency.setValueAtTime(1100, t);
      osc2.frequency.exponentialRampToValueAtTime(1900, t + 0.12);
      osc2.frequency.exponentialRampToValueAtTime(1200, t + 0.32);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.35, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(t);
      osc2.start(t);
      osc1.stop(t + 0.32);
      osc2.stop(t + 0.32);
    } else if (type === "angry") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.linearRampToValueAtTime(680, t + 0.2);
      osc.frequency.linearRampToValueAtTime(380, t + 0.4);

      gain.gain.setValueAtTime(0.3, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    } else if (type === "bounce") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(350, t);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.14);

      gain.gain.setValueAtTime(0.25, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.14);
    } else if (type === "turbo") {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.2, t + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.2);
      });
    }
  } catch {
    // Audio Context fallback handling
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
    text: "Meow! 👋 Welcome to Umar's site!",
    showBallOption: true,
  }));
  const [isBubbleOpen, setIsBubbleOpen] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isHiddenByModal, setIsHiddenByModal] = useState(false);

  useEffect(() => {
    const hide = () => setIsHiddenByModal(true);
    const show = () => setIsHiddenByModal(false);
    window.addEventListener("cat:hide", hide);
    window.addEventListener("cat:show", show);
    return () => {
      window.removeEventListener("cat:hide", hide);
      window.removeEventListener("cat:show", show);
    };
  }, []);
  const [showParticle, setShowParticle] = useState<"heart" | "zap" | "angry" | null>(null);

  // Cycle & Corner Sleep Tracking Refs
  const activeMsgCountRef = useRef(0);
  const isSleepingCycleRef = useRef(false);
  const cornerTargetRef = useRef<number | null>(null);

  // Global Audio Autoplay Unlock Effect
  useEffect(() => {
    const unlockAudio = () => {
      getAudioContext();
    };
    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("mousemove", unlockAudio, { once: true });
    window.addEventListener("click", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });
    window.addEventListener("touchstart", unlockAudio, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockAudio);
      window.removeEventListener("mousemove", unlockAudio);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("keydown", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };
  }, []);

  // Pick random initial greeting after mount (deferred to avoid an SSR/client text mismatch)
  useEffect(() => {
    const id = setTimeout(() => {
      const randomWelcome = WELCOME_MESSAGES[Math.floor(Math.random() * WELCOME_MESSAGES.length)];
      setMessage({ text: randomWelcome, showBallOption: Math.random() < 0.4 });
    }, 0);
    return () => clearTimeout(id);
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
  const triggerParticle = useCallback((type: "heart" | "zap" | "angry") => {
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
    const isTouch = typeof window !== "undefined" && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
    setMessage({
      text: isTouch
        ? "Hey! You dropped me! 😾 Catch me if you can!"
        : "Hey! You dropped me! 😾 Now I'm coming for your cursor!",
    });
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
        cornerTargetRef.current = null;
        isSleepingCycleRef.current = false;
        setCatState("stretch");
        const randomWakeup = WAKEUP_MESSAGES[Math.floor(Math.random() * WAKEUP_MESSAGES.length)];
        setMessage({ text: randomWakeup, action: null, showBallOption: Math.random() < 0.4 });
        triggerParticle("heart");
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
          ballState === "hidden"
        ) {
          cursorReactionCooldownRef.current = now;
          const newDir = e.clientX < catCenterX ? "left" : "right";
          setDirection(newDir);
          setCatState("investigate");
          playWebAudioSound("meow", isMuted);

          const randomMsg = getCursorMessage();
          setMessage({ text: randomMsg, showBallOption: Math.random() < 0.4 });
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
  }, [catState, ballState, isDragging, isRevengeMode, isMuted, triggerParticle]);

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

  // --- 2b. Guaranteed 5-Second Message Rotation & Nap Cycle ---
  useEffect(() => {
    if (isMinimized) return;

    const intervalId = setInterval(() => {
      if (isDragging || isRevengeMode || isMinimized || isSleepingCycleRef.current) {
        return;
      }

      activeMsgCountRef.current += 1;

      // Rotate message every 5 seconds; bubble always stays open.
      const randomMsg = ACTIVE_MESSAGES[Math.floor(Math.random() * ACTIVE_MESSAGES.length)];
      setMessage({ text: randomMsg, showBallOption: Math.random() < 0.35 });
      setIsBubbleOpen(true);
      playWebAudioSound("meow", isMuted);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [isDragging, isRevengeMode, isMinimized, isMuted]);

  // --- 2b. Periodic single sound every 20 seconds ---
  useEffect(() => {
    const soundTimer = setInterval(() => {
      playWebAudioSound("meow", isMuted);
    }, 20000);
    return () => clearInterval(soundTimer);
  }, [isMuted]);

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
    playWebAudioSound("bounce", isMuted);
    setMessage({ text: BALL_MESSAGES[0] });
    setIsBubbleOpen(true);

    setTimeout(() => {
      const newDir = finalTargetX! > currentCatX ? "right" : "left";
      setDirection(newDir);
      setCatState("run");
    }, 450);
  }, [direction, isMuted, triggerParticle]);

  // Random autonomous ball spawn
  useEffect(() => {
    if (isMinimized || isDragging || isRevengeMode) return;
    const timer = setInterval(() => {
      if (ballState === "hidden" && catState === "walk" && Math.random() < 0.35) {
        launchYarnBall();
      }
    }, 35000);
    return () => clearInterval(timer);
  }, [ballState, catState, isDragging, isRevengeMode, isMinimized, launchYarnBall]);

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
    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    if (isTouchDevice) return;
    e.preventDefault();
    if (isMinimized) return;

    setIsDragging(true);
    isInteractingRef.current = true;
    setCatState("held");
    setMessage({ text: "Whoa! You lifted me up! 🙀 Put me down!" });
    setIsBubbleOpen(true);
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

      // Walking to corner to sleep
      if (cornerTargetRef.current !== null && catState !== "sleep") {
        const dist = cornerTargetRef.current - cRef.x;
        if (Math.abs(dist) < 25) {
          const cornerX = cornerTargetRef.current;
          cornerTargetRef.current = null;
          cRef.x = cornerX;
          setPosX(cornerX);
          setCatState("sleep");
          setIsBubbleOpen(false);

          // Sleep duration: 5 to 10 seconds
          const sleepDuration = Math.floor(Math.random() * 5000) + 5000;
          setTimeout(() => {
            if (!isDragging && !isRevengeMode) {
              setCatState("stretch");
              const randomWakeup = WAKEUP_MESSAGES[Math.floor(Math.random() * WAKEUP_MESSAGES.length)];
              setMessage({ text: randomWakeup });
              setIsBubbleOpen(true);
              triggerParticle("heart");
              playWebAudioSound("meow", isMuted);

              setTimeout(() => {
                setCatState("walk");
                isSleepingCycleRef.current = false;
              }, 1800);
            } else {
              isSleepingCycleRef.current = false;
            }
          }, sleepDuration);
          return;
        }

        setWalkStep((s) => (s + 1) % 4);
        setDirection(dist > 0 ? "right" : "left");
        cRef.x += dist > 0 ? 5 : -5;
        setPosX(cRef.x);
        return;
      }

      // AFK Check
      if (
        now - lastActivityTimeRef.current > 60000 &&
        catState !== "sleep" &&
        ballState === "hidden" &&
        !isInteractingRef.current
      ) {
        setCatState("sleep");
        setIsBubbleOpen(false);
        return;
      }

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

    cornerTargetRef.current = null;
    isSleepingCycleRef.current = false;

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

  if (isHiddenByModal) return null;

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
        className="fixed bottom-5 left-5 z-[9999] flex items-center gap-2 rounded-full border-2 border-[#d97706] bg-white px-3.5 py-2 font-mono text-xs text-[#d97706] shadow-2xl backdrop-blur-lg"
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

  // Responsive Edge Clamping for Mobile & Desktop
  const screenWidth = typeof window !== "undefined" ? window.innerWidth : 400;
  const isNearRightEdge = posX > screenWidth - 210;
  const isNearLeftEdge = posX < 75;

  const bubblePosClass = isNearRightEdge
    ? "right-0 left-auto"
    : isNearLeftEdge
    ? "left-0 right-auto"
    : "left-1/2 -translate-x-1/2";

  const tailPosClass = isNearRightEdge
    ? "right-8 left-auto"
    : isNearLeftEdge
    ? "left-8 right-auto"
    : "left-1/2 -translate-x-1/2";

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

      {/* Main Cat Character Container */}
      <div
        id="cat-mascot-container"
        className="fixed bottom-3 z-[9999] pointer-events-none select-none transition-transform duration-75"
        style={{ transform: `translate(${posX}px, ${-posY}px)` }}
      >
        {/* Floating Animated Blue Zzz Particle for Sleeping */}
        {catState === "sleep" && (
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 0.7 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [-4, -22, -38],
              x: [0, 6, -3],
              scale: [0.7, 1.1, 1.3, 0.9],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-7 right-2 pointer-events-none font-mono font-extrabold text-sm text-cyan-400 drop-shadow-[0_2px_8px_rgba(34,211,238,0.8)] select-none flex items-baseline gap-0.5 z-[10000]"
          >
            <span className="text-xs">Z</span>
            <span className="text-sm">z</span>
            <span className="text-base">z</span>
            <span className="text-xs">... 💤</span>
          </motion.div>
        )}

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
              {showParticle === "angry" && <Flame size={12} className="text-red-500 animate-bounce" />}
              <span>
                {showParticle === "heart"
                  ? "Purr! 🐾"
                  : showParticle === "zap"
                  ? "TURBO ⚡"
                  : "REVENGE! 😾"}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Speech Bubble with Edge Clamping */}
        <AnimatePresence mode="wait">
          {isBubbleOpen && catState !== "sleep" && (
            <motion.div
              key={message.text}
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className={`pointer-events-auto absolute bottom-full mb-1.5 z-[9999] max-w-[calc(100vw-28px)] w-auto overflow-hidden whitespace-nowrap rounded-xl border border-[#d97706]/40 bg-white/95 p-1.5 shadow-[0_8px_24px_rgba(217,119,6,0.15)] backdrop-blur-md ${bubblePosClass}`}
            >
              <div className="flex items-center gap-1.5 py-0.5 min-h-[20px]">
                <Sparkles size={13} className="text-[#d97706] shrink-0" />
                <div className="flex-1 flex items-center">
                  {message.showBallOption && ballState === "hidden" ? (
                    <button
                      type="button"
                      onClick={() => launchYarnBall()}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#b45309] hover:text-[#d97706] transition-colors font-bold bg-[#fef3c7] hover:bg-[#fde68a] border border-[#f59e0b]/40 px-2 py-0.5 rounded-md"
                    >
                      <span>🧶</span>
                      <span>Play Yarn Ball!</span>
                    </button>
                  ) : (
                    <p className="text-[10px] font-semibold text-slate-900 leading-snug sm:text-[11px]">
                      {message.text}
                    </p>
                  )}
                </div>
              </div>

              {/* Dynamic Pointer Tail */}
              <div className={`absolute -bottom-1 h-2 w-2 rotate-45 border-r border-b border-[#d97706]/40 bg-white ${tailPosClass}`} />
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
                initial={false}
                animate={{
                  d:
                    catState === "sleep"
                      ? "M 16 34 Q 10 38 6 36"
                      : "M 16 34 Q 4 20 10 8",
                }}
                transition={{
                  duration: 0.3,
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
              ) : catState === "sit" || catState === "sleep" ? (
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
