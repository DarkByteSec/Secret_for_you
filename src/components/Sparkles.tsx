import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

interface GlowOrb {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface CursorSparkle {
  id: number;
  x: number;
  y: number;
  size: number;
}

export const Sparkles: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [cursorSparkles, setCursorSparkles] = useState<CursorSparkle[]>([]);

  const stars = useMemo<Star[]>(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        x: (i * 37) % 100,
        y: (i * 53 + 11) % 100,
        size: 1.5 + (i % 3) * 1.2,
        duration: 2.6 + (i % 5) * 0.9,
        delay: (i % 7) * 0.5,
      })),
    []
  );

  const orbs = useMemo<GlowOrb[]>(
    () => [
      {
        id: 1,
        x: 15,
        y: 20,
        size: 320,
        duration: 18,
        delay: 0,
        color: "rgba(246, 171, 201, 0.14)",
      },
      {
        id: 2,
        x: 78,
        y: 25,
        size: 380,
        duration: 22,
        delay: 2,
        color: "rgba(201, 166, 232, 0.13)",
      },
      {
        id: 3,
        x: 50,
        y: 78,
        size: 360,
        duration: 20,
        delay: 4,
        color: "rgba(248, 191, 210, 0.1)",
      },
    ],
    []
  );

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let lastTime = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastTime < 55) return;
      lastTime = now;

      const id = now + Math.random();
      const newSparkle: CursorSparkle = {
        id,
        x: e.clientX + (Math.random() - 0.5) * 14,
        y: e.clientY + (Math.random() - 0.5) * 14,
        size: 4 + Math.random() * 5,
      };

      setCursorSparkles((prev) => [...prev.slice(-10), newSparkle]);
      setTimeout(() => {
        setCursorSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 650);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Gentle ambient blurred light orbs */}
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-3xl"
          style={{
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            transform: "translate(-50%, -50%)",
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 30, -20, 0],
                  y: [0, -25, 20, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Twinkling stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-cream"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            boxShadow: "0 0 8px rgba(255, 248, 244, 0.8)",
          }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.45 }
              : {
                  opacity: [0.15, 0.85, 0.15],
                  scale: [0.8, 1.25, 0.8],
                }
          }
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Subtle desktop mouse-following sparkles */}
      <AnimatePresence>
        {cursorSparkles.map((sparkle) => (
          <motion.span
            key={sparkle.id}
            initial={{ opacity: 0.85, scale: 0.4 }}
            animate={{ opacity: 0, scale: 1.4, y: -12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="fixed rounded-full bg-romantic-pink"
            style={{
              left: sparkle.x,
              top: sparkle.y,
              width: sparkle.size,
              height: sparkle.size,
              boxShadow: "0 0 10px rgba(246, 171, 201, 0.9)",
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
