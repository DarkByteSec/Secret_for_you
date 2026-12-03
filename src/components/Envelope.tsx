import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

interface EnvelopeProps {
  onOpenComplete: () => void;
}

export const Envelope: React.FC<EnvelopeProps> = ({ onOpenComplete }) => {
  const [isOpening, setIsOpening] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    const delay = prefersReducedMotion ? 150 : 1250;
    setTimeout(() => {
      onOpenComplete();
    }, delay);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, y: -16 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center"
    >
      <motion.button
        type="button"
        onClick={handleOpen}
        disabled={isOpening}
        whileHover={isOpening || prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
        whileTap={isOpening || prefersReducedMotion ? undefined : { scale: 0.98 }}
        aria-label="Tap to open your letter"
        className="group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-romantic-pink/70 rounded-2xl p-2"
      >
        {/* Ambient glow behind envelope */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-romantic-pink/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-75"
          aria-hidden="true"
        />

        {/* 3D Envelope Container */}
        <div
          className="relative h-52 w-76 sm:h-60 sm:w-88"
          style={{ perspective: "1000px" }}
        >
          {/* Back of envelope */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#e995b8] to-[#d97da4] shadow-[0_24px_60px_rgba(0,0,0,0.5),0_0_40px_rgba(246,171,201,0.25)]" />

          {/* Letter peeking out & sliding up */}
          <motion.div
            initial={{ y: 12 }}
            animate={
              isOpening
                ? { y: -96, scale: 1.03 }
                : { y: 10 }
            }
            transition={{
              duration: 0.85,
              delay: isOpening ? 0.35 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-4 right-4 top-3 h-40 sm:h-44 rounded-xl border border-romantic-pink/30 bg-cream px-5 py-4 shadow-md"
          >
            <div className="flex items-center justify-between border-b border-romantic-pink/25 pb-2">
              <span className="font-serif text-sm italic text-burgundy/70">
                For You
              </span>
              <Heart className="h-3.5 w-3.5 fill-romantic-pink/70 text-romantic-pink" />
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-2 w-3/4 rounded-full bg-romantic-pink/25" />
              <div className="h-2 w-full rounded-full bg-romantic-pink/20" />
              <div className="h-2 w-5/6 rounded-full bg-romantic-pink/20" />
            </div>
          </motion.div>

          {/* Left & Right & Bottom Envelope Folds */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
            aria-hidden="true"
          >
            {/* Left fold */}
            <div
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#f6abc9] to-[#f29ec0]"
              style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
            />
            {/* Right fold */}
            <div
              className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-[#f6abc9] to-[#f29ec0]"
              style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
            />
            {/* Bottom fold */}
            <div
              className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#f8bfd2] to-[#f4a5c4] shadow-[0_-4px_15px_rgba(23,11,27,0.12)]"
              style={{ clipPath: "polygon(0 100%, 50% 15%, 100% 100%)" }}
            />
          </div>

          {/* Top Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              zIndex: isOpening ? 0 : 20,
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-32 sm:h-36"
          >
            <div
              className="h-full w-full rounded-t-2xl bg-gradient-to-b from-[#fad0df] to-[#f6abc9] shadow-sm"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            />
          </motion.div>

          {/* Wax Seal with Heart Icon */}
          <motion.div
            animate={
              isOpening
                ? { opacity: 0, scale: 0.6 }
                : prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.06, 1] }
            }
            transition={
              isOpening
                ? { duration: 0.25 }
                : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            }
            className="absolute left-1/2 top-[44%] z-30 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#f8bfd2]/70 bg-gradient-to-br from-[#c95b88] to-[#8f2d56] shadow-[0_6px_18px_rgba(23,11,27,0.45)]"
          >
            <Heart className="h-5 w-5 fill-cream text-cream" />
          </motion.div>
        </div>
      </motion.button>

      {/* Hint text */}
      <motion.p
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.65, 1, 0.65] }
        }
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="mt-6 text-sm sm:text-base tracking-wide text-soft-rose/90"
      >
        Tap to open your letter ♡
      </motion.p>
    </motion.div>
  );
};
