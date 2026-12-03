export interface LetterData {
  greeting: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export const LETTER_CONTENT: LetterData = {
  greeting: "My favorite person,",
  paragraphs: [
    "There are some things that are difficult to put into words, but I still want to try.",
    "You make ordinary moments feel special, and somehow you make the world a little softer and brighter.",
    "Thank you for being you. I hope this little corner of the internet makes you smile, because it was made with you in mind.",
  ],
  closing: "With all my love,",
  signature: "Someone who cares about you ♡",
};

/**
 * Configurable path to your optional romantic background music.
 * Place an audio file (e.g., /music/romantic-melody.mp3) in the `public/` folder.
 * If no audio file exists, the website will still work gracefully.
 */
export const MUSIC_CONFIG = {
  src: "/music/romantic-melody.mp3",
  defaultVolume: 0.22,
};
