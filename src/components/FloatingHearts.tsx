import React, { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HeartParticle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  sway: number;
  color: string;
}

interface FloatingHeartsProps {
  count?: number;
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({ count = 16 }) => {
  const prefersReducedMotion = useReducedMotion();

  const hearts = useMemo<HeartParticle[]>(() => {
    const colors = ["#F6ABC9", "#F8BFD2", "#C9A6E8", "#FFF8F4"];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (i * 100) / count + ((i % 3) - 1) * 3,
      size: 10 + (i % 5) * 4,
      duration: 14 + (i % 6) * 3,
      delay: (i % 7) * 1.8,
      opacity: 0.14 + (i % 4) * 0.08,
      sway: (i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 10),
      color: colors[i % colors.length],
    }));
  }, [count]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{
            y: "108vh",
            x: `${heart.x}vw`,
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            y: "-12vh",
            x: [`${heart.x}vw`, `calc(${heart.x}vw + ${heart.sway}px)`, `${heart.x}vw`],
            opacity: [0, heart.opacity, heart.opacity, 0],
            scale: [0.8, 1, 0.95],
            rotate: [-8, 8, -5],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            width: heart.size,
            height: heart.size,
            color: heart.color,
            filter: "drop-shadow(0 0 8px rgba(246, 171, 201, 0.35))",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-full h-full"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
};
