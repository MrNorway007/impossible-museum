"use client";

import { useCollection } from "@/hooks/useCollection";
import { ArtifactCard } from "@/components/ArtifactCard";
import { MuseumNav } from "@/components/MuseumNav";
import { SoundToggle } from "@/components/SoundToggle";
import Link from "next/link";

export default function CollectionPage() {
  const { collection, remove } = useCollection();

  return (
    <>
      <MuseumNav />
      <SoundToggle />

      <main className="min-h-screen pt-20 sm:pt-24 pb-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 sm:mb-14 fade-in-up">
            <p className="text-brass/60 tracking-[0.3em] uppercase text-xs mb-3">
              Personal Collection
            </p>
            <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl text-parchment mb-4">
              Cabinet of Curiosities
            </h1>
            <div className="brass-divider w-32 mx-auto mb-6" />
            <p className="text-parchment/50 text-sm sm:text-base max-w-lg mx-auto">
              {collection.length === 0
                ? "Your cabinet stands empty. Visit the gallery to acquire artifacts."
                : `${collection.length} artifact${collection.length !== 1 ? "s" : ""} acquired`}
            </p>
          </div>

          {/* Empty state */}
          {collection.length === 0 && (
            <div className="text-center py-20 fade-in-up">
              <div className="w-20 h-20 mx-auto mb-6 border-2 border-brass/20 rounded-full flex items-center justify-center">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-brass/30"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </div>
              <p className="text-parchment/30 italic mb-8">
                The shelves await their first impossible treasure...
              </p>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 border border-brass/30 text-brass/70 tracking-[0.15em] uppercase text-sm hover:border-brass/60 hover:text-brass transition-all duration-300 rounded-sm"
              >
                Visit the Gallery
              </Link>
            </div>
          )}

          {/* Collection Grid */}
          {collection.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 stagger-children">
                {collection.map((artifact, i) => (
                  <div key={artifact.id} className="relative group/card">
                    <ArtifactCard artifact={artifact} index={i} />
                    {/* Remove button */}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        remove(artifact.id);
                      }}
                      className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-walnut-dark/80 border border-parchment/10 flex items-center justify-center text-parchment/30 hover:text-parchment/70 hover:border-parchment/30 opacity-0 group-hover/card:opacity-100 transition-all duration-300"
                      title="Remove from collection"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                    {/* Acquired timestamp */}
                    {artifact.acquiredAt && (
                      <p className="text-center text-[10px] text-parchment/20 mt-2 italic">
                        Acquired{" "}
                        {new Date(artifact.acquiredAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                          }
                        )}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="text-center mt-12">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-2 text-brass/50 hover:text-brass transition-colors text-sm tracking-wider uppercase"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Discover More Artifacts
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}
