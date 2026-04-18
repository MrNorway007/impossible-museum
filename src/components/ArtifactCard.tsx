"use client";

import { Artifact } from "@/lib/artifacts";
import Link from "next/link";

export function ArtifactCard({
  artifact,
  index = 0,
}: {
  artifact: Artifact;
  index?: number;
}) {
  return (
    <Link
      href={`/artifact/${artifact.id}`}
      className="group block fade-in-up"
      style={{ animationDelay: `${index * 120}ms` }}
    >
      <div className="museum-frame rounded-sm p-1 transition-all duration-500 hover:scale-[1.02] group-hover:shadow-[0_0_30px_rgba(196,151,90,0.15)]">
        <div className="parchment-bg p-5 sm:p-6 rounded-sm min-h-[220px] flex flex-col relative overflow-hidden">
          {/* Corner ornaments */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-walnut/20" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-walnut/20" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-walnut/20" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-walnut/20" />

          <div className="flex items-start justify-between mb-3">
            <span className="text-[10px] sm:text-xs tracking-[0.2em] uppercase text-walnut/50 font-medium">
              {artifact.civilization}
            </span>
            <span className="text-[10px] sm:text-xs text-walnut/40 italic">
              {artifact.era}
            </span>
          </div>

          <h3 className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl text-walnut-dark mb-3 group-hover:text-brass-dark transition-colors duration-300 leading-tight">
            {artifact.name}
          </h3>

          <p className="text-sm text-walnut/70 leading-relaxed line-clamp-4 flex-1">
            {artifact.description.substring(0, 180)}
            {artifact.description.length > 180 ? "..." : ""}
          </p>

          <div className="mt-4 pt-3 border-t border-walnut/10 flex items-center justify-between">
            <span className="text-[10px] sm:text-xs text-walnut/40 italic">
              {artifact.material}
            </span>
            <span className="text-xs text-brass-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wider uppercase">
              Examine &rarr;
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
