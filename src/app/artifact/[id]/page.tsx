"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Artifact } from "@/lib/artifacts";
import { useCollection } from "@/hooks/useCollection";
import { getShareUrl } from "@/lib/sharing";
import { MuseumNav } from "@/components/MuseumNav";
import { SoundToggle } from "@/components/SoundToggle";
import Link from "next/link";

export default function ArtifactDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { acquire, has } = useCollection();
  const [artifact, setArtifact] = useState<Artifact | null>(null);
  const [isAcquired, setIsAcquired] = useState(false);
  const [copied, setCopied] = useState(false);
  const [revealedChars, setRevealedChars] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const id = params.id as string;

    // Try sessionStorage (current exhibition)
    const stored = sessionStorage.getItem("museum-exhibition");
    if (stored) {
      try {
        const artifacts: Artifact[] = JSON.parse(stored);
        const found = artifacts.find((a) => a.id === id);
        if (found) {
          setArtifact(found);
          setIsAcquired(has(found.id));
          return;
        }
      } catch {
        // ignore
      }
    }

    // Try localStorage (collection)
    try {
      const collection = JSON.parse(
        localStorage.getItem("impossible-museum-collection") || "[]"
      );
      const found = collection.find((a: Artifact) => a.id === id);
      if (found) {
        setArtifact(found);
        setIsAcquired(true);
        return;
      }
    } catch {
      // ignore
    }
  }, [params.id, has]);

  // Typewriter reveal effect for description
  useEffect(() => {
    if (!artifact) return;
    const totalChars = artifact.description.length;
    if (revealedChars >= totalChars) return;

    const speed = Math.max(2, 15 - Math.floor(revealedChars / 50));
    const timer = setTimeout(() => {
      setRevealedChars((prev) => Math.min(prev + speed, totalChars));
    }, 16);

    return () => clearTimeout(timer);
  }, [artifact, revealedChars]);

  const handleAcquire = () => {
    if (!artifact || isAcquired) return;
    acquire(artifact);
    setIsAcquired(true);
  };

  const handleShare = async () => {
    if (!artifact) return;
    const url = getShareUrl(artifact);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback — select text
      prompt("Share this artifact:", url);
    }
  };

  if (!artifact) {
    return (
      <>
        <MuseumNav />
        <main className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="text-parchment/40 text-lg italic mb-6">
              This artifact has returned to the void...
            </p>
            <Link
              href="/gallery"
              className="text-brass hover:text-brass-light transition-colors tracking-wider uppercase text-sm"
            >
              &larr; Return to Gallery
            </Link>
          </div>
        </main>
      </>
    );
  }

  const descriptionText = artifact.description.substring(0, revealedChars);
  const isRevealing = revealedChars < artifact.description.length;

  return (
    <>
      <MuseumNav />
      <SoundToggle />

      <main className="min-h-screen pt-20 sm:pt-24 pb-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <button
            onClick={() => router.back()}
            className="text-parchment/40 hover:text-parchment/70 transition-colors text-sm tracking-wider uppercase mb-8 inline-flex items-center gap-2"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
          </button>

          {/* Artifact Display */}
          <div
            className={`museum-frame rounded-sm p-1 transition-all duration-1000 ${
              mounted ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="parchment-bg p-6 sm:p-10 rounded-sm relative">
              {/* Corner ornaments */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-walnut/15" />
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-walnut/15" />
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-walnut/15" />
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-walnut/15" />

              {/* Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-walnut/50 font-medium">
                  {artifact.civilization}
                </span>
                <span className="text-[10px] sm:text-xs text-walnut/40 italic">
                  {artifact.era}
                </span>
              </div>

              {/* Name */}
              <h1 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-4xl text-walnut-dark mb-2 leading-tight">
                {artifact.name}
              </h1>

              <div className="h-px bg-gradient-to-r from-walnut/20 via-brass-dark/30 to-walnut/20 my-6" />

              {/* Description with typewriter */}
              <div className="mb-8">
                <h2 className="text-xs tracking-[0.2em] uppercase text-walnut/40 mb-4">
                  Curator&apos;s Description
                </h2>
                <div className="text-base sm:text-lg text-walnut-dark/80 leading-relaxed whitespace-pre-line">
                  {descriptionText}
                  {isRevealing && (
                    <span className="typewriter-cursor" />
                  )}
                </div>
              </div>

              {/* Backstory */}
              <div
                className={`mb-8 transition-opacity duration-1000 ${
                  !isRevealing ? "opacity-100" : "opacity-0"
                }`}
              >
                <h2 className="text-xs tracking-[0.2em] uppercase text-walnut/40 mb-4">
                  Origin &amp; Provenance
                </h2>
                <p className="text-sm sm:text-base text-walnut-dark/70 leading-relaxed italic">
                  {artifact.backstory}
                </p>
              </div>

              {/* Material */}
              <div
                className={`transition-opacity duration-1000 ${
                  !isRevealing ? "opacity-100" : "opacity-0"
                }`}
              >
                <div className="h-px bg-walnut/10 mb-4" />
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-walnut/40">
                  <span>
                    <span className="tracking-[0.15em] uppercase">
                      Material:
                    </span>{" "}
                    <span className="italic">{artifact.material}</span>
                  </span>
                  <span className="italic">
                    Catalog #{artifact.id.substring(0, 8).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div
            className={`flex flex-wrap items-center justify-center gap-4 mt-8 transition-all duration-700 delay-300 ${
              mounted
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
          >
            <button
              onClick={handleAcquire}
              disabled={isAcquired}
              className={`inline-flex items-center gap-2 px-6 py-3 border text-sm tracking-[0.15em] uppercase transition-all duration-300 rounded-sm ${
                isAcquired
                  ? "border-brass/20 text-brass/40 cursor-default"
                  : "border-brass/40 text-brass hover:border-brass hover:bg-brass/10"
              }`}
            >
              {isAcquired ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  Acquired
                </>
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Acquire for Collection
                </>
              )}
            </button>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-6 py-3 border border-parchment/20 text-parchment/60 text-sm tracking-[0.15em] uppercase hover:border-parchment/40 hover:text-parchment/80 transition-all duration-300 rounded-sm"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
              {copied ? "Link Copied!" : "Share Artifact"}
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
