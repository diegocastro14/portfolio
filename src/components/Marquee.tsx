"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const items = [
  "Inteligencia Artificial",
  "Machine Learning",
  "Automacao",
  "Next.js",
  "TypeScript",
  "LLMs",
  "Agentes AI",
  "Estrategia Digital",
  "Full Stack",
  "Cloud Native",
  "AI First",
  "RAG Systems",
];

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const lastScrollY = useRef(0);
  const rafRef = useRef<number>(0);

  // Track scroll velocity for speed-linked marquee
  const updateSpeed = useCallback(() => {
    const currentY = window.scrollY;
    const delta = Math.abs(currentY - lastScrollY.current);
    lastScrollY.current = currentY;
    // Smooth decay towards base speed
    setScrollSpeed((prev) => prev * 0.85 + delta * 0.15);
    rafRef.current = requestAnimationFrame(updateSpeed);
  }, []);

  useEffect(() => {
    rafRef.current = requestAnimationFrame(updateSpeed);
    return () => cancelAnimationFrame(rafRef.current);
  }, [updateSpeed]);

  // Dynamic speed: base 35s, faster when scrolling
  const speedMultiplier = Math.max(0.3, 1 - scrollSpeed * 0.02);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-y border-white/[0.03] bg-black/80 py-6"
    >
      {/* Top line with glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee ${35 * speedMultiplier}s linear infinite`,
        }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-10 flex items-center gap-10">
            <span className="text-[14px] font-medium uppercase tracking-[0.25em] text-white/[0.08] transition-colors duration-300 hover:text-white/30">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/[0.08]" />
          </span>
        ))}
      </div>

      {/* Second row — reversed direction, different speed */}
      <div
        className="mt-4 flex whitespace-nowrap"
        style={{
          animation: `marqueeReverse ${28 * speedMultiplier}s linear infinite`,
        }}
      >
        {[...items.slice().reverse(), ...items.slice().reverse()].map((item, i) => (
          <span key={i} className="mx-10 flex items-center gap-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/[0.05]">
              {item}
            </span>
            <span className="h-0.5 w-0.5 rounded-full bg-white/[0.06]" />
          </span>
        ))}
      </div>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-black to-transparent" />

      {/* Bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marqueeReverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
