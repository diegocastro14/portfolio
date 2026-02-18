"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { useAppleReveal, useScrollProgress, lerp } from "@/lib/useScrollReveal";

export default function Depoimentos() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(null);
  const { ref: headerRef, style: headerStyle } = useAppleReveal({
    translateY: [80, 0],
    scale: [0.92, 1],
    opacity: [0, 1],
    blur: [12, 0],
  });
  const { ref: cardRef, style: cardStyle } = useAppleReveal({
    translateY: [60, 0],
    scale: [0.95, 1],
    opacity: [0, 1],
    blur: [8, 0],
  });
  const { ref: parallaxRef, progress } = useScrollProgress({ start: 0.1, end: 0.5 });

  const items = siteConfig.testimonials;

  useEffect(() => {
    if (items.length < 2) return;
    intervalRef.current = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % items.length);
        setIsTransitioning(false);
      }, 400);
    }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [items.length]);

  const goTo = (i: number) => {
    if (i === current) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(i);
      setIsTransitioning(false);
    }, 400);
  };

  if (items.length === 0) return null;

  const t = items[current];

  return (
    <section
      id="depoimentos"
      ref={parallaxRef as React.RefObject<HTMLElement>}
      className="relative overflow-hidden bg-black px-6 py-24 md:py-44 lg:px-8"
    >
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />

      {/* Animated glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] rounded-full"
        style={{
          background: "radial-gradient(circle, white, transparent 60%)",
          transform: `translate(-50%, -50%) scale(${lerp(0.7, 1.1, progress)})`,
          opacity: lerp(0, 0.03, progress),
        }}
      />

      {/* Quote marks — large decorative */}
      <div
        className="pointer-events-none absolute left-[10%] top-[20%] hidden text-[300px] font-serif leading-none text-white/[0.015] select-none sm:block"
        style={{
          transform: `translateY(${lerp(40, -40, progress)}px)`,
        }}
      >
        &ldquo;
      </div>
      <div
        className="pointer-events-none absolute right-[10%] bottom-[20%] hidden text-[300px] font-serif leading-none text-white/[0.015] select-none sm:block"
        style={{
          transform: `translateY(${lerp(-40, 40, progress)}px) rotate(180deg)`,
        }}
      >
        &ldquo;
      </div>

      <div className="relative mx-auto max-w-[900px]">
        {/* Header */}
        <div ref={headerRef as React.RefObject<HTMLDivElement>} style={headerStyle} className="text-center mb-20">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-8 bg-white/10" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">06</span>
            <div className="h-px w-8 bg-white/10" />
          </div>
          <h2 className="mt-6 gradient-text font-sans text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            Depoimentos
          </h2>
        </div>

        {/* Testimonial card */}
        <div
          ref={cardRef as React.RefObject<HTMLDivElement>}
          style={cardStyle}
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-10 sm:rounded-3xl sm:px-10 sm:py-16 md:px-16 md:py-20 backdrop-blur-sm">
            <div className="gradient-radial-center pointer-events-none absolute inset-0 opacity-30" />

            {/* Parallax decorative dots */}
            <div
              className="absolute top-8 right-8 h-2 w-2 rounded-full bg-white/[0.06]"
              style={{ transform: `translate(${lerp(10, -10, progress)}px, ${lerp(-5, 5, progress)}px)` }}
            />
            <div
              className="absolute bottom-8 left-8 h-1.5 w-1.5 rounded-full bg-white/[0.08]"
              style={{ transform: `translate(${lerp(-8, 8, progress)}px, ${lerp(5, -5, progress)}px)` }}
            />

            <div className={`relative transition-all duration-500 ease-[var(--easing-apple)] ${isTransitioning ? "opacity-0 translate-y-4 blur-sm" : "opacity-100 translate-y-0 blur-0"}`}>
              {/* Avatar */}
              <div className="flex justify-center mb-10">
                <div className="relative">
                  <div className="h-16 w-16 rounded-full border border-white/[0.08] bg-white/[0.03] flex items-center justify-center overflow-hidden">
                    <span className="text-xl font-bold gradient-text">{t.author.charAt(0)}</span>
                  </div>
                  <div className="absolute -inset-1 rounded-full border border-dashed border-white/[0.06] animate-[spin_20s_linear_infinite]" />
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-center">
                <p className="text-[18px] font-light leading-[1.7] text-white/50 sm:text-[22px] sm:leading-[1.8] md:text-[26px] md:leading-[1.7]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-10 flex flex-col items-center gap-2">
                <div className="h-px w-12 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                <p className="mt-2 text-[14px] font-semibold text-white/60">{t.author}</p>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/20">
                  {t.role} — {t.company}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          {items.length > 1 && (
            <div className="mt-10 flex justify-center gap-3">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`relative h-2.5 rounded-full transition-all duration-500 ${
                    i === current
                      ? "w-10 bg-white/40"
                      : "w-2.5 bg-white/[0.08] hover:bg-white/15"
                  }`}
                  aria-label={`Depoimento ${i + 1}`}
                >
                  {i === current && (
                    <div className="absolute inset-0 rounded-full bg-white/20 animate-pulse" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
