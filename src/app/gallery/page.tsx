"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Artifact, parseArtifactsFromStream, DEMO_ARTIFACTS } from "@/lib/artifacts";
import { ArtifactCard } from "@/components/ArtifactCard";
import { MuseumNav } from "@/components/MuseumNav";
import { SoundToggle } from "@/components/SoundToggle";

export default function GalleryPage() {
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [streamProgress, setStreamProgress] = useState("");
  const idMapRef = useRef<Map<number, string>>(new Map());

  // Load from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem("museum-exhibition");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setArtifacts(parsed);
          setHasGenerated(true);
        }
      } catch {
        // ignore
      }
    }
  }, []);

  const generate = useCallback(async () => {
    setIsGenerating(true);
    setArtifacts([]);
    setStreamProgress("");
    setHasGenerated(true);
    idMapRef.current = new Map();

    try {
      const response = await fetch("/api/generate", { method: "POST" });

      if (!response.ok) {
        throw new Error("Generation failed");
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("No reader");
      }

      const decoder = new TextDecoder();
      let fullText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        fullText += decoder.decode(value, { stream: true });
        setStreamProgress(fullText);

        const parsed = parseArtifactsFromStream(fullText, idMapRef.current);
        if (parsed.length > 0) {
          setArtifacts([...parsed]);
        }
      }

      // Final parse
      const finalArtifacts = parseArtifactsFromStream(
        fullText,
        idMapRef.current
      );
      setArtifacts(finalArtifacts);
      sessionStorage.setItem(
        "museum-exhibition",
        JSON.stringify(finalArtifacts)
      );
    } catch {
      // Fallback to demo artifacts
      setArtifacts(DEMO_ARTIFACTS);
      sessionStorage.setItem(
        "museum-exhibition",
        JSON.stringify(DEMO_ARTIFACTS)
      );
    } finally {
      setIsGenerating(false);
    }
  }, []);

  // Auto-generate on first visit if no artifacts
  useEffect(() => {
    if (!hasGenerated && artifacts.length === 0) {
      generate();
    }
  }, [hasGenerated, artifacts.length, generate]);

  return (
    <>
      <MuseumNav />
      <SoundToggle />

      <main className="min-h-screen pt-20 sm:pt-24 pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-14 fade-in-up">
            <p className="text-brass/60 tracking-[0.3em] uppercase text-xs mb-3">
              Current Exhibition
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-parchment mb-4">
              Gallery of the Impossible
            </h1>
            <div className="brass-divider w-32 mx-auto mb-6" />
            <p className="text-parchment/50 text-sm sm:text-base max-w-lg mx-auto">
              {isGenerating
                ? "The curator is arranging today's exhibition..."
                : `${artifacts.length} artifact${artifacts.length !== 1 ? "s" : ""} on display`}
            </p>
          </div>

          {/* Loading state */}
          {isGenerating && artifacts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-16 h-16 border-2 border-brass/20 border-t-brass rounded-full animate-spin mb-6" />
              <p className="text-parchment/40 text-sm italic candle-flicker">
                Manifesting artifacts from the void...
              </p>
              {streamProgress && (
                <div className="mt-6 max-w-md text-center">
                  <p className="text-parchment/20 text-xs font-mono truncate typewriter-cursor">
                    {streamProgress.substring(
                      Math.max(0, streamProgress.length - 60)
                    )}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Artifact Grid */}
          {artifacts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 stagger-children">
              {artifacts.map((artifact, i) => (
                <ArtifactCard key={artifact.id} artifact={artifact} index={i} />
              ))}
            </div>
          )}

          {/* Generate New button */}
          {hasGenerated && !isGenerating && (
            <div className="text-center mt-12 sm:mt-16 fade-in-up">
              <button
                onClick={generate}
                className="inline-flex items-center gap-3 px-6 py-3 border border-brass/30 text-brass/80 tracking-[0.15em] uppercase text-xs sm:text-sm hover:border-brass/60 hover:text-brass hover:bg-brass/5 transition-all duration-300 rounded-sm"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M23 4v6h-6M1 20v-6h6" />
                  <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
                </svg>
                <span>Summon New Exhibition</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
