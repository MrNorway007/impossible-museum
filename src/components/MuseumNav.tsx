"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Entrance" },
  { href: "/gallery", label: "Gallery" },
  { href: "/collection", label: "Collection" },
];

export function MuseumNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-shadow/90 backdrop-blur-sm border-b border-brass/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-[family-name:var(--font-playfair)] text-base sm:text-lg text-brass tracking-wider hover:text-brass-light transition-colors"
        >
          The Impossible Museum
        </Link>
        <div className="flex gap-4 sm:gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase transition-colors duration-300 ${
                pathname === link.href
                  ? "text-brass"
                  : "text-parchment/50 hover:text-parchment"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
