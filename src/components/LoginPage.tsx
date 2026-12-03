import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Lock } from "lucide-react";

interface LoginPageProps {
  onSuccess: () => void;
}

const SECRET_PASSWORD = "Januray 12,2008";

export const LoginPage: React.FC<LoginPageProps> = ({ onSuccess }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === SECRET_PASSWORD) {
      setError(false);
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 py-10"
    >
      <motion.section
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          x: error && !prefersReducedMotion ? [0, -8, 8, -5, 5, 0] : 0,
        }}
        transition={{
          duration: error ? 0.45 : 0.85,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-romantic-pink/20 bg-burgundy/45 p-8 sm:p-10 text-center shadow-[0_20px_70px_rgba(0,0,0,0.55),0_0_50px_rgba(246,171,201,0.12)] backdrop-blur-xl"
        aria-labelledby="login-heading"
      >
        {/* Subtle top inner glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-romantic-pink/15 blur-3xl"
          aria-hidden="true"
        />

        {/* Small glowing heart icon */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.08, 1], opacity: [0.88, 1, 0.88] }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-romantic-pink/30 bg-romantic-pink/10 text-romantic-pink shadow-[0_0_25px_rgba(246,171,201,0.4)]"
        >
          <Heart className="h-5 w-5 fill-romantic-pink/80" />
        </motion.div>

        <h1
          id="login-heading"
          className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-cream"
        >
          A Little Secret For You...
        </h1>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-soft-rose/80">
          A tiny place, holding something special. Only you know the way in.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
          <div className="relative">
            <label htmlFor="secret-password" className="sr-only">
              Secret password
            </label>
            <div
              className={`relative flex items-center rounded-2xl border bg-plum/60 transition-all duration-300 ${
                error
                  ? "border-romantic-pink/70 shadow-[0_0_18px_rgba(246,171,201,0.28)]"
                  : isFocused
                    ? "border-romantic-pink/60 shadow-[0_0_22px_rgba(246,171,201,0.22)]"
                    : "border-cream/15 hover:border-romantic-pink/35"
              }`}
            >
              <Lock
                className="ml-4 h-4 w-4 shrink-0 text-lavender/70"
                aria-hidden="true"
              />
              <input
                id="secret-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(false);
                }}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder="Enter our secret..."
                autoComplete="off"
                className="w-full bg-transparent px-3.5 py-3.5 text-sm sm:text-base text-cream placeholder:text-cream/35 focus:outline-none"
              />
            </div>

            <AnimatePresence mode="wait">
              {error && (
                <motion.p
                  key="error-msg"
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25 }}
                  role="alert"
                  className="mt-2.5 text-xs sm:text-sm text-romantic-pink"
                >
                  Not quite, sweetheart. Try again ♡
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="submit"
            whileHover={
              prefersReducedMotion
                ? undefined
                : {
                    scale: 1.02,
                    boxShadow: "0 0 30px rgba(246, 171, 201, 0.45)",
                  }
            }
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            className="w-full cursor-pointer rounded-2xl bg-gradient-to-r from-romantic-pink via-soft-rose to-lavender px-6 py-3.5 text-sm sm:text-base font-medium text-plum shadow-[0_8px_25px_rgba(246,171,201,0.3)] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            Unlock My Heart ❤️
          </motion.button>
        </form>
      </motion.section>
    </motion.main>
  );
};
