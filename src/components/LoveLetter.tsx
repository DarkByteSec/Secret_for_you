import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles as SparklesIcon } from "lucide-react";
import { LETTER_CONTENT } from "../data/letter";

interface LoveLetterProps {
  onClose?: () => void;
}

export const LoveLetter: React.FC<LoveLetterProps> = ({ onClose }) => {
  const prefersReducedMotion = useReducedMotion();

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.9,
        delay: prefersReducedMotion ? 0 : 0.35 + index * 0.85,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      aria-label="A romantic letter for you"
      className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-romantic-pink/40 bg-gradient-to-br from-[#FFF8F4] via-[#FFF3F6] to-[#FCE8F0] p-7 sm:p-12 text-plum shadow-[0_25px_80px_rgba(0,0,0,0.55),0_0_50px_rgba(246,171,201,0.2)]"
    >
      {/* Delicate inner decorative frame */}
      <div
        className="pointer-events-none absolute inset-3 sm:inset-4 rounded-2xl border border-romantic-pink/30"
        aria-hidden="true"
      />

      {/* Corner heart decorations */}
      <Heart
        className="pointer-events-none absolute left-6 top-6 h-3.5 w-3.5 fill-romantic-pink/45 text-romantic-pink/60"
        aria-hidden="true"
      />
      <Heart
        className="pointer-events-none absolute right-6 top-6 h-3.5 w-3.5 fill-romantic-pink/45 text-romantic-pink/60"
        aria-hidden="true"
      />

      <div dir="rtl" className="relative z-10 px-1 sm:px-3 py-2 text-right">
        {/* Greeting */}
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          className="font-serif text-2xl sm:text-3xl italic font-medium text-burgundy"
        >
          {LETTER_CONTENT.greeting}
        </motion.p>

        {/* Paragraphs */}
        <div className="mt-6 space-y-5 font-serif text-lg sm:text-xl leading-relaxed sm:leading-[1.85] text-plum/90">
          {LETTER_CONTENT.paragraphs.map((paragraph, idx) => (
            <motion.p
              key={idx}
              custom={idx + 1}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Closing & Signature */}
        {(LETTER_CONTENT.closing || LETTER_CONTENT.signature) && (
          <motion.div
            custom={LETTER_CONTENT.paragraphs.length + 1}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-9 border-t border-romantic-pink/25 pt-6"
          >
            {LETTER_CONTENT.closing && (
              <p className="font-serif text-lg sm:text-xl italic text-burgundy/85">
                {LETTER_CONTENT.closing}
              </p>
            )}
            {LETTER_CONTENT.signature && (
              <p className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-burgundy">
                {LETTER_CONTENT.signature}
              </p>
            )}
          </motion.div>
        )}

        {/* Subtle footer action */}
        {onClose && (
          <motion.div
            custom={LETTER_CONTENT.paragraphs.length + 2}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-8 flex items-center justify-center"
          >
            <button
              type="button"
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-romantic-pink/40 bg-white/60 px-4 py-1.5 text-xs font-medium text-burgundy/80 transition-all hover:border-romantic-pink hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-romantic-pink"
            >
              <SparklesIcon className="h-3.5 w-3.5 text-romantic-pink" />
              <span>Fold letter</span>
            </button>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
};
