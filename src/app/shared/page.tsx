"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState, useEffect } from "react";
import { Artifact } from "@/lib/artifacts";
import { decodeArtifact } from "@/lib/sharing";
import { useCollection } from "@/hooks/useCollection";
import { MuseumNav } from "@/components/MuseumNav";
import { SoundToggle } from "@/components/SoundToggle";
import Link from "next/link";

function SharedArtifactContent() {
  const searchParams = useSearchParams();
  const { acquire, has } = useCollection();
  const [artifact, setArtifact] = useState<Artifact | null>(null);
  const [isAcquired, setIsAcquired] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const encoded = searchParams.get("artifact");
    if (encoded) {
      const decoded = decodeArtifact(encoded);
      if (decoded) {
        setArtifact(decoded);
        setIsAcquired(has(decoded.id));
      }
    }
  }, [searchParams, has]);

  if (!artifact) {
    return (
      <div className="text-center py-20">
        <p className="text-parchment/40 text-lg italic mb-6">
          This shared artifact could not be decoded...
        </p>
        <Link
          href="/gallery"
          className="text-brass hover:text-brass-light transition-colors tracking-wider uppercase text-sm"
        >
          Visit the Gallery Instead
        </Link>
      </div>
    );
  }

  const handleAcquire = () => {
    if (isAcquired) return;
    acquire(artifact);
    setIsAcquired(true);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8 fade-in-up">
        <p className="text-brass/60 tracking-[0.3em] uppercase text-xs mb-3">
          Shared Artifact
        </p>
        <p className="text-parchment/40 text-sm italic">
          Someone has shared a wonder from The Impossible Museum
        </p>
      </div>

      <div
        className={`museum-frame rounded-sm p-1 transition-all duration-1000 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="parchment-bg p-6 sm:p-10 rounded-sm relative">
          <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-walnut/15" />
          <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-walnut/15" />
          <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-walnut/15" />
          <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-walnut/15" />

          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-walnut/50">
              {artifact.civilization}
            </span>
            <span className="text-[10px] sm:text-xs text-walnut/40 italic">
              {artifact.era}
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-4xl text-walnut-dark mb-2 leading-tight">
            {artifact.name}
          </h1>

          <div className="h-px bg-gradient-to-r from-walnut/20 via-brass-dark/30 to-walnut/20 my-6" />

          <div className="mb-8">
            <h2 className="text-xs tracking-[0.2em] uppercase text-walnut/40 mb-4">
              Curator&apos;s Description
            </h2>
            <div className="text-base sm:text-lg text-walnut-dark/80 leading-relaxed whitespace-pre-line">
              {artifact.description}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xs tracking-[0.2em] uppercase text-walnut/40 mb-4">
              Origin &amp; Provenance
            </h2>
            <p className="text-sm sm:text-base text-walnut-dark/70 leading-relaxed italic">
              {artifact.backstory}
            </p>
          </div>

          <div className="h-px bg-walnut/10 mb-4" />
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-walnut/40">
            <span>
              <span className="tracking-[0.15em] uppercase">Material:</span>{" "}
              <span className="italic">{artifact.material}</span>
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
        <button
          onClick={handleAcquire}
          disabled={isAcquired}
          className={`inline-flex items-center gap-2 px-6 py-3 border text-sm tracking-[0.15em] uppercase transition-all duration-300 rounded-sm ${
            isAcquired
              ? "border-brass/20 text-brass/40 cursor-default"
              : "border-brass/40 text-brass hover:border-brass hover:bg-brass/10"
          }`}
        >
          {isAcquired ? "Acquired" : "Acquire for Collection"}
        </button>

        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 px-6 py-3 border border-parchment/20 text-parchment/60 text-sm tracking-[0.15em] uppercase hover:border-parchment/40 hover:text-parchment/80 transition-all duration-300 rounded-sm"
        >
          Explore the Gallery
        </Link>
      </div>
    </div>
  );
}

export default function SharedPage() {
  return (
    <>
      <MuseumNav />
      <SoundToggle />

      <main className="min-h-screen pt-20 sm:pt-24 pb-24 px-4 sm:px-6">
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20">
              <div className="w-12 h-12 border-2 border-brass/20 border-t-brass rounded-full animate-spin" />
            </div>
          }
        >
          <SharedArtifactContent />
        </Suspense>
      </main>
    </>
  );
}
