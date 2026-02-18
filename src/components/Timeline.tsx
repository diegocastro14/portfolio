"use client";

import { siteConfig } from "@/data/site";
import { useAppleReveal, useScrollProgress, lerp } from "@/lib/useScrollReveal";

function TimelineItem({ item, index, total }: {
  item: typeof siteConfig.timeline[0];
  index: number;
  total: number;
}) {
  const { ref, style } = useAppleReveal({
    translateY: [60, 0],
    scale: [0.94, 1],
    opacity: [0, 1],
    blur: [10, 0],
  });

  const { ref: parallaxRef, progress } = useScrollProgress({ start: 0.1, end: 0.6 });
  const isLeft = index % 2 === 0;
  const isHighlight = item.type === "highlight";

  return (
    <div
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        (parallaxRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative"
      style={style}
    >
      {/* Connector line growing on scroll */}
      {index < total - 1 && (
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px hidden md:block">
          <div
            className="w-full bg-gradient-to-b from-white/[0.08] to-white/[0.02]"
            style={{
              height: `${lerp(0, 100, progress)}%`,
              transition: "none",
            }}
          />
        </div>
      )}

      <div className={`relative grid md:grid-cols-[1fr_80px_1fr] gap-6 items-center ${isLeft ? "" : ""}`}>
        {/* Left content (or empty) */}
        <div className={`${isLeft ? "md:text-right" : "md:col-start-3"}`}>
          <div
            className={`group relative overflow-hidden rounded-2xl p-8 transition-all duration-500 ${
              isHighlight
                ? "bg-white/[0.04] border border-white/[0.1] shadow-[0_0_60px_rgba(255,255,255,0.03)]"
                : "bg-white/[0.015] border border-white/[0.04]"
            } hover:border-white/[0.15] hover:bg-white/[0.04]`}
            style={{
              transform: `translateX(${lerp(isLeft ? -30 : 30, 0, progress)}px)`,
            }}
          >
            {/* Highlight glow */}
            {isHighlight && (
              <div className="absolute -top-16 left-1/2 -translate-x-1/2 h-32 w-32 rounded-full bg-white/[0.06] blur-[50px] animate-glow-pulse" />
            )}

            {/* Image placeholder with parallax */}
            {item.image && (
              <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-xl">
                <div
                  className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-white/[0.01]"
                  style={{
                    transform: `scale(${lerp(1.15, 1, progress)})`,
                  }}
                />
                <div className="absolute inset-0 bg-grid-fine opacity-20" />

                {/* Floating year badge on image */}
                <div className="absolute bottom-3 right-3 z-10">
                  <span className="inline-flex items-center rounded-full border border-white/[0.1] bg-black/60 px-3 py-1 text-[10px] font-bold tracking-wider text-white/50 backdrop-blur-md">
                    {item.year}
                  </span>
                </div>

                {/* Parallax orb */}
                <div
                  className="absolute top-1/2 left-1/2 h-20 w-20 rounded-full bg-white/[0.04] blur-[25px]"
                  style={{
                    transform: `translate(${lerp(-30, 30, progress)}px, ${lerp(-15, 15, progress)}px)`,
                  }}
                />

                <div className="absolute inset-0 rounded-xl border border-white/[0.04]" />
              </div>
            )}

            <div className="relative">
              {isHighlight && (
                <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/60 animate-pulse" />
                  Destaque
                </span>
              )}

              {/* Mobile year badge */}
              <div className="mb-3 md:hidden">
                <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-white/40">
                  {item.year}
                </span>
              </div>

              <div className={`flex items-center gap-3 ${isLeft ? "md:justify-end" : ""}`}>
                <div className={`h-6 w-6 rounded-lg border flex items-center justify-center ${
                  item.type === "company" ? "border-white/[0.08] bg-white/[0.03] text-white/25" :
                  item.type === "education" ? "border-white/[0.08] bg-white/[0.03] text-white/25" :
                  "border-white/[0.12] bg-white/[0.06] text-white/40"
                }`}>
                  {item.type === "company" ? (
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72" />
                    </svg>
                  ) : item.type === "education" ? (
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                    </svg>
                  ) : (
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                  )}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/20">{item.type === "company" ? "Empresa" : item.type === "education" ? "Formação" : "Marco"}</span>
              </div>

              <h3 className={`mt-3 text-xl font-bold tracking-tight transition-colors duration-500 group-hover:text-white ${
                isHighlight ? "text-white/90" : "text-white/70"
              }`}>
                {item.title}
              </h3>

              <p className="mt-3 text-[14px] font-light leading-[1.8] text-white/25 transition-colors duration-500 group-hover:text-white/35">
                {item.description}
              </p>
            </div>
          </div>
        </div>

        {/* Center dot */}
        <div className="hidden md:flex items-center justify-center">
          <div
            className={`relative h-4 w-4 rounded-full border-2 transition-all duration-500 ${
              isHighlight
                ? "border-white/40 bg-white/20 shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                : "border-white/15 bg-white/[0.05]"
            }`}
            style={{
              transform: `scale(${lerp(0.5, 1, progress)})`,
            }}
          >
            {isHighlight && (
              <div className="absolute -inset-2 rounded-full border border-white/[0.08] animate-pulse-soft" />
            )}
          </div>
        </div>

        {/* Empty spacer for grid alignment */}
        {isLeft && <div className="hidden md:block" />}
        {!isLeft && <div className="hidden md:block md:col-start-1 md:row-start-1" />}
      </div>
    </div>
  );
}

export default function Timeline() {
  const { ref: headerRef, style: headerStyle } = useAppleReveal({
    translateY: [100, 0],
    scale: [0.9, 1],
    opacity: [0, 1],
    blur: [15, 0],
  });

  return (
    <section id="trajetoria" className="relative overflow-hidden bg-[#030303] px-6 py-24 md:py-44 lg:px-8">
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-neural opacity-30" />

      {/* Vertical center line — ghost */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/[0.03] to-transparent hidden md:block" />

      <div className="relative mx-auto max-w-[1200px]">
        {/* Header */}
        <div ref={headerRef as React.RefObject<HTMLDivElement>} style={headerStyle} className="text-center mb-24">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-8 bg-white/10" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">05</span>
            <div className="h-px w-8 bg-white/10" />
          </div>
          <h2 className="mt-6 gradient-text font-sans text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            Trajetoria
          </h2>
          <p className="mt-6 mx-auto max-w-md text-[16px] font-light leading-relaxed text-white/30">
            Uma jornada de empreendedorismo, inovacao e inteligencia artificial.
          </p>
        </div>

        {/* Timeline items */}
        <div className="flex flex-col gap-8 md:gap-0">
          {siteConfig.timeline.map((item, i) => (
            <TimelineItem key={item.title} item={item} index={i} total={siteConfig.timeline.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
