"use client";

import { useEffect, useState, useRef } from "react";
import { siteConfig } from "@/data/site";
import Particles from "./Particles";

export default function Hero() {
  const [visible, setVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => window.removeEventListener("mousemove", onMouse);
  }, []);

  const opacity = Math.max(0, 1 - scrollY / 600);

  return (
    <section ref={sectionRef} className="relative flex min-h-[100dvh] items-center overflow-hidden bg-black">
      {/* Dot grid background */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />

      {/* Particle constellation */}
      <Particles />

      {/* Mouse-following spotlight */}
      <div
        className="pointer-events-none absolute z-[2] h-[800px] w-[800px] rounded-full opacity-[0.04] transition-transform duration-[2000ms] ease-out"
        style={{
          background: "radial-gradient(circle, white 0%, transparent 70%)",
          left: `${mousePos.x * 100}%`,
          top: `${mousePos.y * 100}%`,
          transform: `translate(-50%, -50%)`,
        }}
      />

      {/* Central massive glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[2] h-[1000px] w-[1000px] rounded-full animate-glow-pulse"
        style={{
          background: "radial-gradient(circle, white 0%, transparent 60%)",
          transform: `translate(-50%, -50%) translateY(${scrollY * -0.08}px)`,
          opacity: 0.05,
        }}
      />

      {/* Horizontal accent lines */}
      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ opacity: opacity * 0.5 }}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-0 right-0 h-px"
            style={{
              top: `${20 + i * 20}%`,
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,${0.03 + i * 0.005}) 30%, rgba(255,255,255,${0.03 + i * 0.005}) 70%, transparent 100%)`,
              transform: `translateY(${scrollY * (0.02 + i * 0.01)}px)`,
            }}
          />
        ))}
      </div>

      {/* Vertical beam lines — decorative */}
      <div className="pointer-events-none absolute inset-0 z-[2]" style={{ opacity: opacity * 0.3 }}>
        <div className="absolute left-[15%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.04] to-transparent" />
        <div className="absolute left-[85%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
      </div>

      {/* Content */}
      <div
        className="relative z-10 mx-auto w-full max-w-[1200px] px-6 lg:px-8"
        style={{ opacity, transform: `translateY(${scrollY * -0.12}px)` }}
      >
        <div className="max-w-[900px]">
          {/* Badge */}
          <div
            className={`mb-8 md:mb-16 transition-all duration-[1400ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-white/[0.06] bg-white/[0.02] px-5 py-2.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-30" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-white/40">
                Aberto para projetos
              </span>
            </div>
          </div>

          {/* Name — cinematic reveal with outline effect */}
          <div className="overflow-hidden">
            <h1
              className={`font-sans text-[clamp(4rem,12vw,10rem)] font-bold leading-[0.85] tracking-[-0.05em] transition-all duration-[1600ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[110%]"}`}
              style={{ transitionDelay: "200ms" }}
            >
              <span className="gradient-text-hero inline-block">Diego</span>
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              className={`font-sans text-[clamp(4rem,12vw,10rem)] font-bold leading-[0.85] tracking-[-0.05em] transition-all duration-[1600ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[110%]"}`}
              style={{ transitionDelay: "400ms" }}
            >
              <span className="text-outline inline-block">Castro</span>
              <span className="gradient-text-hero">.</span>
            </h1>
          </div>

          {/* Role descriptor — monospaced accent */}
          <div
            className={`mt-6 md:mt-8 flex flex-wrap items-center gap-3 md:gap-4 transition-all duration-[1200ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "700ms" }}
          >
            <div className="h-px w-8 md:w-12 bg-gradient-to-r from-white/50 to-transparent" />
            <span className="font-mono text-[10px] md:text-[12px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/30">
              Cultura AI First
            </span>
            <div className="hidden sm:block h-3 w-px bg-white/10" />
            <span className="font-mono text-[10px] md:text-[12px] uppercase tracking-[0.15em] md:tracking-[0.2em] text-white/20">
              Shark Tank Brasil
            </span>
          </div>

          {/* Tagline */}
          <p
            className={`mt-10 max-w-[520px] text-[1.35rem] font-light leading-[1.6] text-white/50 md:text-[1.5rem] transition-all duration-[1400ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "900ms" }}
          >
            {siteConfig.tagline}
          </p>

          <p
            className={`mt-4 max-w-[480px] text-[15px] leading-[1.8] text-white/20 transition-all duration-[1400ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "1100ms" }}
          >
            {siteConfig.subtitle}
          </p>

          {/* CTAs */}
          <div
            className={`mt-10 md:mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 transition-all duration-[1400ms] ease-[var(--easing-out-expo)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            style={{ transitionDelay: "1300ms" }}
          >
            <a
              href="#projetos"
              onClick={(e) => { e.preventDefault(); document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-full bg-white px-10 py-4 text-[14px] font-semibold text-black transition-all duration-500 hover:shadow-[0_0_80px_rgba(255,255,255,0.15)] hover:scale-[1.02]"
            >
              <span className="relative z-10">Explorar trabalho</span>
              <svg className="relative z-10 h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-black/[0.07] to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a
              href="#contato"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group flex items-center justify-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-10 py-4 text-[14px] font-medium text-white/50 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:text-white hover:bg-white/[0.05] hover:scale-[1.02]"
            >
              Fale Comigo
              <svg className="h-3.5 w-3.5 -rotate-45 transition-transform duration-500 group-hover:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[3] h-64 bg-gradient-to-t from-black via-black/50 to-transparent" />

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-10 left-1/2 z-[4] -translate-x-1/2 transition-all duration-[1800ms] ${visible ? "opacity-100" : "opacity-0"}`}
        style={{ transitionDelay: "2200ms", opacity: opacity * 0.5 }}
      >
        <div className="flex flex-col items-center gap-4">
          <span className="font-mono text-[9px] font-medium uppercase tracking-[0.4em] text-white/20">Scroll</span>
          <div className="relative h-10 w-px overflow-hidden bg-white/[0.06]">
            <div className="absolute inset-0 bg-gradient-to-b from-white/50 to-transparent animate-[scrollLine_2.5s_ease-in-out_infinite]" />
          </div>
        </div>
        <style jsx>{`
          @keyframes scrollLine {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
          }
        `}</style>
      </div>
    </section>
  );
}
