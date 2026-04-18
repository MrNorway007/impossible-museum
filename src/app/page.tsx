"use client";

import Link from "next/link";
import { MuseumNav } from "@/components/MuseumNav";
import { SoundToggle } from "@/components/SoundToggle";
import { useState, useEffect } from "react";

export default function EntranceHall() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      <MuseumNav />
      <SoundToggle />

      <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
        {/* Candlelight radial glows */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-amber/5 blur-3xl candle-flicker" />
        <div
          className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-amber/4 blur-3xl candle-flicker"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber/3 blur-3xl candle-flicker"
          style={{ animationDelay: "0.7s" }}
        />

        {/* Content */}
        <div
          className={`relative z-10 text-center max-w-2xl transition-all duration-[1500ms] ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Ornamental top */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 sm:w-24 h-px bg-gradient-to-r from-transparent to-brass/50" />
            <div className="w-2 h-2 rotate-45 border border-brass/50" />
            <div className="w-16 sm:w-24 h-px bg-gradient-to-l from-transparent to-brass/50" />
          </div>

          <p className="text-brass/70 tracking-[0.3em] uppercase text-xs sm:text-sm mb-4">
            You stand before the threshold of
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-6xl md:text-7xl text-parchment mb-6 leading-tight candle-flicker">
            The Impossible
            <br />
            <span className="text-brass italic">Museum</span>
          </h1>

          <div className="brass-divider w-48 mx-auto mb-8" />

          <p
            className={`text-base sm:text-lg text-parchment/60 leading-relaxed mb-12 max-w-lg mx-auto font-light transition-all duration-1000 delay-500 ${
              mounted ? "opacity-100" : "opacity-0"
            }`}
          >
            A repository of artifacts from civilizations that never existed.
            Each visit reveals new wonders drawn from the spaces between history
            and imagination.
          </p>

          <Link
            href="/gallery"
            className={`group inline-flex items-center gap-3 px-8 py-4 border-2 border-brass/40 text-brass tracking-[0.2em] uppercase text-sm hover:border-brass hover:bg-brass/10 transition-all duration-500 rounded-sm candle-glow ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            <span>Enter the Museum</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="group-hover:translate-x-1 transition-transform duration-300"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>

          {/* Ornamental bottom */}
          <div className="flex items-center justify-center gap-4 mt-16">
            <div className="w-8 h-px bg-brass/20" />
            <p className="text-[10px] tracking-[0.3em] text-parchment/20 uppercase">
              Est. in no particular year
            </p>
            <div className="w-8 h-px bg-brass/20" />
          </div>
        </div>
      </main>
    </>
  );
}
