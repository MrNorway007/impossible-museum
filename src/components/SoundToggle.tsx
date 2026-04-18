"use client";

import { useState, useRef, useEffect } from "react";
import { MuseumAmbience } from "@/lib/sound";

export function SoundToggle() {
  const [playing, setPlaying] = useState(false);
  const ambience = useRef<MuseumAmbience | null>(null);

  useEffect(() => {
    ambience.current = new MuseumAmbience();
    return () => {
      ambience.current?.stop();
    };
  }, []);

  const toggle = () => {
    if (ambience.current) {
      const nowPlaying = ambience.current.toggle();
      setPlaying(nowPlaying);
    }
  };

  return (
    <button
      onClick={toggle}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-walnut border border-brass/30 flex items-center justify-center text-brass hover:border-brass/60 transition-all duration-300 candle-glow"
      title={playing ? "Mute ambience" : "Play museum ambience"}
      aria-label={playing ? "Mute ambience" : "Play museum ambience"}
    >
      {playing ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M19.07 4.93a10 10 0 010 14.14" />
          <path d="M15.54 8.46a5 5 0 010 7.07" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  );
}
