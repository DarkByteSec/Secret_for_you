import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingHearts } from "./components/FloatingHearts";
import { Sparkles } from "./components/Sparkles";
import { LoginPage } from "./components/LoginPage";
import { Envelope } from "./components/Envelope";
import { LoveLetter } from "./components/LoveLetter";
import { MusicPlayer } from "./components/MusicPlayer";

type Stage = "login" | "envelope" | "letter";

export const App: React.FC = () => {
  const [stage, setStage] = useState<Stage>("login");

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-plum via-burgundy to-plum text-cream">
      {/* Ambient dreamy background layers */}
      <Sparkles />
      <FloatingHearts count={stage === "login" ? 12 : 18} />

      {/* Optional background music control */}
      <MusicPlayer />

      <AnimatePresence mode="wait">
        {stage === "login" ? (
          <LoginPage key="login" onSuccess={() => setStage("envelope")} />
        ) : (
          <motion.main
            key="experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeInOut" }}
            className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-4 py-14 sm:py-20"
          >
            {/* Romantic Introduction */}
            <motion.header
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mb-10 sm:mb-12 text-center"
            >
              <h1 className="font-serif text-4xl sm:text-6xl font-semibold tracking-wide text-cream drop-shadow-[0_0_25px_rgba(246,171,201,0.3)]">
                For You.
              </h1>
              <p className="mt-3 text-sm sm:text-base text-soft-rose/85 max-w-md mx-auto leading-relaxed">
                Some words have been waiting just for you...
              </p>
            </motion.header>

            {/* Envelope -> Love Letter */}
            <div className="w-full max-w-3xl">
              <AnimatePresence mode="wait">
                {stage === "envelope" ? (
                  <Envelope
                    key="envelope"
                    onOpenComplete={() => setStage("letter")}
                  />
                ) : (
                  <LoveLetter
                    key="letter"
                    onClose={() => setStage("envelope")}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
