import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, Pause, Play, VolumeX } from "lucide-react";
import { MUSIC_CONFIG } from "../data/letter";

export const MusicPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = new Audio(MUSIC_CONFIG.src);
    audio.loop = true;
    audio.volume = MUSIC_CONFIG.defaultVolume;
    audio.preload = "none";

    const handleError = () => {
      setHasError(true);
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    audio.addEventListener("error", handleError);
    audio.addEventListener("ended", handleEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("ended", handleEnded);
      audioRef.current = null;
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setHasError(true);
        setIsPlaying(false);
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <motion.button
        type="button"
        onClick={togglePlay}
        disabled={hasError}
        whileHover={hasError ? undefined : { scale: 1.05 }}
        whileTap={hasError ? undefined : { scale: 0.96 }}
        aria-label={
          hasError
            ? "Background music unavailable"
            : isPlaying
              ? "Pause background music"
              : "Play background music"
        }
        title={
          hasError
            ? "Add an audio file at public/music/romantic-melody.mp3"
            : isPlaying
              ? "Pause music"
              : "Play romantic music"
        }
        className={`group flex items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-romantic-pink/70 ${
          hasError
            ? "cursor-not-allowed border-cream/10 bg-burgundy/40 text-cream/40"
            : "cursor-pointer border-romantic-pink/25 bg-burgundy/65 text-cream/90 shadow-[0_0_20px_rgba(246,171,201,0.15)] hover:border-romantic-pink/50 hover:bg-burgundy/85 hover:shadow-[0_0_24px_rgba(246,171,201,0.28)]"
        }`}
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-romantic-pink/15 text-romantic-pink">
          {hasError ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : isPlaying ? (
            <Pause className="h-3.5 w-3.5" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
          )}
        </span>

        <span className="hidden sm:inline tracking-wide">
          {hasError ? "No audio" : isPlaying ? "Playing" : "Music"}
        </span>

        {!hasError && (
          <Music
            className={`h-3.5 w-3.5 text-lavender/80 transition-transform duration-500 ${
              isPlaying ? "animate-pulse" : ""
            }`}
          />
        )}
      </motion.button>
    </motion.div>
  );
};
