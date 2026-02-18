"use client";

import { siteConfig } from "@/data/site";
import { useAppleReveal, useScrollProgress, lerp } from "@/lib/useScrollReveal";

const icons: Record<string, React.ReactNode> = {
  brain: (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
    </svg>
  ),
  strategy: (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
    </svg>
  ),
  channels: (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
    </svg>
  ),
  product: (
    <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
};

function ServiceCard({ service, index }: { service: typeof siteConfig.services[0]; index: number }) {
  const { ref, style } = useAppleReveal({
    translateY: [80, 0],
    scale: [0.9, 1],
    opacity: [0, 1],
    blur: [12, 0],
  });

  const { ref: parallaxRef, progress } = useScrollProgress({ start: 0.1, end: 0.7 });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        (parallaxRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className={`group relative grid gap-8 md:grid-cols-2 md:gap-12 items-center ${isEven ? "" : "md:direction-rtl"}`}
      style={style}
    >
      {/* Image side */}
      <div className={`relative overflow-hidden rounded-2xl aspect-[4/3] ${isEven ? "" : "md:order-2"}`}>
        {/* Placeholder gradient when no image */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-white/[0.01]"
          style={{
            transform: `scale(${lerp(1.1, 1, progress)})`,
          }}
        />
        <div className="absolute inset-0 bg-grid-fine opacity-30" />

        {/* Floating icon */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `translateY(${lerp(20, -20, progress)}px)`,
          }}
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm text-white/20 transition-all duration-700 group-hover:text-white/40 group-hover:border-white/[0.15] group-hover:scale-110">
            {icons[service.icon] || icons.brain}
          </div>
        </div>

        {/* Decorative orbs that move on scroll */}
        <div
          className="absolute top-[20%] left-[15%] h-32 w-32 rounded-full bg-white/[0.02] blur-[40px]"
          style={{ transform: `translate(${lerp(-20, 20, progress)}px, ${lerp(10, -10, progress)}px)` }}
        />
        <div
          className="absolute bottom-[20%] right-[15%] h-24 w-24 rounded-full bg-white/[0.03] blur-[30px]"
          style={{ transform: `translate(${lerp(15, -15, progress)}px, ${lerp(-10, 10, progress)}px)` }}
        />

        {/* Corner lines */}
        <div className="absolute top-4 left-4 h-8 w-px bg-gradient-to-b from-white/10 to-transparent" />
        <div className="absolute top-4 left-4 h-px w-8 bg-gradient-to-r from-white/10 to-transparent" />
        <div className="absolute bottom-4 right-4 h-8 w-px bg-gradient-to-t from-white/10 to-transparent" />
        <div className="absolute bottom-4 right-4 h-px w-8 bg-gradient-to-l from-white/10 to-transparent" />

        {/* Border */}
        <div className="absolute inset-0 rounded-2xl border border-white/[0.06] transition-colors duration-500 group-hover:border-white/[0.12]" />
      </div>

      {/* Content side */}
      <div className={`${isEven ? "" : "md:order-1"}`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/15">0{index + 1}</span>
          <div className="h-px w-6 bg-white/10" />
        </div>

        <h3
          className="text-3xl font-bold tracking-tight text-white/80 transition-colors duration-500 group-hover:text-white md:text-4xl"
          style={{
            transform: `translateX(${lerp(isEven ? -20 : 20, 0, progress)}px)`,
          }}
        >
          {service.title}
        </h3>

        <p
          className="mt-5 text-[16px] font-light leading-[1.9] text-white/30 transition-colors duration-500 group-hover:text-white/40"
          style={{
            opacity: lerp(0.5, 1, progress),
          }}
        >
          {service.description}
        </p>

        {/* Features */}
        <div className="mt-8 grid grid-cols-2 gap-3">
          {service.features.map((feature, fi) => (
            <div
              key={feature}
              className="flex items-center gap-2.5 rounded-lg border border-white/[0.04] bg-white/[0.015] px-4 py-3 transition-all duration-500 group-hover:border-white/[0.08] group-hover:bg-white/[0.025]"
              style={{
                opacity: lerp(0, 1, Math.max(0, Math.min(1, (progress - 0.2 - fi * 0.05) * 4))),
                transform: `translateY(${lerp(10, 0, Math.max(0, Math.min(1, (progress - 0.2 - fi * 0.05) * 4)))}px)`,
              }}
            >
              <div className="h-1 w-1 rounded-full bg-white/30" />
              <span className="text-[12px] font-medium text-white/30 group-hover:text-white/45 transition-colors duration-500">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Servicos() {
  const { ref: headerRef, style: headerStyle } = useAppleReveal({
    translateY: [100, 0],
    scale: [0.9, 1],
    opacity: [0, 1],
    blur: [15, 0],
  });

  return (
    <section id="servicos" className="relative overflow-hidden bg-black px-6 py-44 lg:px-8">
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-15" />

      {/* Vertical decorative lines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[20%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
        <div className="absolute left-[80%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        {/* Header */}
        <div ref={headerRef as React.RefObject<HTMLDivElement>} style={headerStyle}>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">04</span>
            <div className="h-px w-8 bg-white/10" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">Servicos</span>
          </div>
          <h2 className="mt-6 gradient-text font-sans text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            O que faco
          </h2>
          <p className="mt-6 max-w-md text-[16px] font-light leading-relaxed text-white/30">
            Solucoes completas para empresas que querem liderar com inteligencia artificial.
          </p>
        </div>

        {/* Service cards */}
        <div className="mt-24 flex flex-col gap-32">
          {siteConfig.services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
