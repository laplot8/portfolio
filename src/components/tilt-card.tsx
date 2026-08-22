"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";

import { cn } from "@/lib/utils";
import { useIsTouchDevice } from "@/lib/use-touch-device";

export function TiltCard({
  children,
  className,
  maxTilt = 8,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isTouch = useIsTouchDevice();

  const disabled = shouldReduceMotion || isTouch;

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const opacity = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  const springOpacity = useSpring(opacity, { stiffness: 200, damping: 30 });

  const rotateX = useTransform(springY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [0, 1], [-maxTilt, maxTilt]);
  const glareXPercent = useTransform(springX, [0, 1], ["0%", "100%"]);
  const glareYPercent = useTransform(springY, [0, 1], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareXPercent} ${glareYPercent}, rgba(245,165,36,0.16), transparent 55%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (disabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseEnter() {
    if (disabled) return;
    opacity.set(1);
  }

  function handleMouseLeave() {
    x.set(0.5);
    y.set(0.5);
    opacity.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={disabled ? undefined : { scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      style={
        disabled
          ? undefined
          : { rotateX, rotateY, transformPerspective: 900 }
      }
      className={cn(
        "relative [transform-style:preserve-3d] transition-shadow duration-300 hover:shadow-2xl hover:shadow-black/40",
        className
      )}
    >
      {children}
      {glare && !disabled ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: glareBackground, opacity: springOpacity }}
        />
      ) : null}
    </motion.div>
  );
}
