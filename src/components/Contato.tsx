"use client";

import { siteConfig } from "@/data/site";
import { useAppleReveal, useScrollProgress, lerp } from "@/lib/useScrollReveal";
import { useRef, useEffect, useState } from "react";

export default function Contato() {
  const { ref: sectionRef, progress } = useScrollProgress({ start: 0.1, end: 0.5 });
  const { ref: ctaRef, style: ctaStyle } = useAppleReveal({
    translateY: [40, 0],
    scale: [0.95, 1],
    opacity: [0, 1],
    blur: [8, 0],
  });
  const { ref: socialRef, style: socialStyle } = useAppleReveal({
    translateY: [30, 0],
    scale: [0.98, 1],
    opacity: [0, 1],
    blur: [4, 0],
  });

  // Scroll-driven title animation
  const titleScale = lerp(0.7, 1, Math.min(1, progress * 2));
  const titleOpacity = lerp(0, 1, Math.min(1, progress * 2.5));
  const titleBlur = lerp(20, 0, Math.min(1, progress * 2));
  const titleY = lerp(80, 0, Math.min(1, progress * 2));
  const lineScale = lerp(0, 1, Math.max(0, Math.min(1, (progress - 0.3) * 3)));
  const subtitleOpacity = lerp(0, 1, Math.max(0, Math.min(1, (progress - 0.35) * 4)));

  return (
    <section
      id="contato"
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative overflow-hidden bg-black px-6 py-24 md:py-52 lg:px-8"
    >
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-15" />

      {/* Massive glow — scroll-driven */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[1200px] w-[1200px] rounded-full"
        style={{
          background: "radial-gradient(circle, white, transparent 50%)",
          transform: `translate(-50%, -50%) scale(${lerp(0.6, 1, progress)})`,
          opacity: lerp(0, 0.04, progress),
          transition: "none",
        }}
      />

      {/* Decorative vertical lines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
        <div className="absolute left-3/4 top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
      </div>

      {/* Orbital system — larger & more elaborate */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div
          className="relative h-[400px] w-[400px] sm:h-[600px] sm:w-[600px] md:h-[900px] md:w-[900px]"
          style={{
            opacity: lerp(0, 1, Math.min(1, progress * 2)),
            transform: `scale(${lerp(0.8, 1, progress)}) rotate(${lerp(-10, 0, progress)}deg)`,
          }}
        >
          <div className="absolute inset-0 rounded-full border border-white/[0.015] animate-[spin_80s_linear_infinite]" />
          <div className="absolute inset-[80px] rounded-full border border-dashed border-white/[0.02] animate-[spin_55s_linear_infinite_reverse]" />
          <div className="absolute inset-[180px] rounded-full border border-white/[0.015] animate-[spin_35s_linear_infinite]" />
          <div className="absolute inset-[300px] rounded-full border border-dashed border-white/[0.01] animate-[spin_20s_linear_infinite_reverse]" />
          {/* Orbiting dots */}
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-white/[0.08] animate-pulse-soft" />
          <div className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white/[0.08] animate-pulse-soft" style={{ animationDelay: "2s" }} />
          <div className="absolute bottom-[80px] left-[80px] h-1 w-1 rounded-full bg-white/[0.1] animate-pulse-soft" style={{ animationDelay: "4s" }} />
          <div className="absolute top-[80px] right-[80px] h-1 w-1 rounded-full bg-white/[0.06]" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[800px] text-center">
        {/* Section number */}
        <div
          className="flex items-center justify-center gap-4 mb-10"
          style={{
            opacity: lerp(0, 1, Math.min(1, progress * 3)),
            transform: `translateY(${lerp(20, 0, Math.min(1, progress * 3))}px)`,
          }}
        >
          <div className="h-px w-8 bg-white/10" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">03</span>
          <div className="h-px w-8 bg-white/10" />
        </div>

        {/* Main headline — Apple-style scale+blur reveal */}
        <div className="overflow-hidden">
          <h2
            className="gradient-text font-sans text-5xl font-bold tracking-tight sm:text-7xl md:text-9xl"
            style={{
              transform: `translateY(${titleY}px) scale(${titleScale})`,
              opacity: titleOpacity,
              filter: `blur(${titleBlur}px)`,
              willChange: "transform, opacity, filter",
            }}
          >
            Vamos
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2
            className="text-outline font-sans text-5xl font-bold tracking-tight sm:text-7xl md:text-9xl"
            style={{
              transform: `translateY(${lerp(100, 0, Math.min(1, progress * 1.8))}px) scale(${titleScale})`,
              opacity: lerp(0, 1, Math.min(1, progress * 2)),
              filter: `blur(${lerp(25, 0, Math.min(1, progress * 1.8))}px)`,
              willChange: "transform, opacity, filter",
            }}
          >
            conversar.
          </h2>
        </div>

        <div
          className="mx-auto mt-8 h-px w-32 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          style={{
            transform: `scaleX(${lineScale})`,
            opacity: lineScale,
          }}
        />

        <p
          className="mt-8 text-lg font-light text-white/25"
          style={{
            opacity: subtitleOpacity,
            transform: `translateY(${lerp(15, 0, subtitleOpacity)}px)`,
            filter: `blur(${lerp(4, 0, subtitleOpacity)}px)`,
          }}
        >
          Tem um projeto em mente? Me conta.
        </p>

        {/* CTA */}
        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className="mt-14"
          style={ctaStyle}
        >
          <a
            href={`mailto:${siteConfig.email}?subject=Novo Projeto — [via portfolio]`}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-10 py-4 text-[14px] font-semibold text-black transition-all duration-500 hover:shadow-[0_0_100px_rgba(255,255,255,0.15)] hover:scale-[1.03] sm:px-14 sm:py-5 sm:text-[15px]"
          >
            <span className="relative z-10">Enviar mensagem</span>
            <svg className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/[0.06] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </a>
        </div>

        {/* Social links */}
        <div
          ref={socialRef as React.RefObject<HTMLDivElement>}
          className="mt-20 flex flex-col items-center gap-8"
          style={socialStyle}
        >
          <div className="h-12 w-px bg-gradient-to-b from-white/10 to-transparent" />
          <div className="flex items-center gap-6 sm:gap-8 md:gap-12">
            {[
              { name: "LinkedIn", url: siteConfig.social.linkedin },
              { name: "GitHub", url: siteConfig.social.github },
              { name: "Twitter", url: siteConfig.social.twitter },
            ].map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link relative font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/15 transition-all duration-500 hover:text-white/60"
              >
                {s.name}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-gradient-to-r from-white/40 to-transparent transition-all duration-500 group-hover/link:w-full" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
