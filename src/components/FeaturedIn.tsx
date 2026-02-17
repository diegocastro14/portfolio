"use client";

import { useAppleReveal } from "@/lib/useScrollReveal";

const features = [
  {
    name: "Shark Tank Brasil",
    highlight: true,
    description: "PremiaPão — 2.000+ unidades",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
  {
    name: "Stanford University",
    highlight: false,
    description: "Programa de Inovação",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
      </svg>
    ),
  },
  {
    name: "2.000+ Unidades",
    highlight: false,
    description: "Rede de franquias nacional",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
];

export default function FeaturedIn() {
  const { ref: sectionRef, style: sectionStyle } = useAppleReveal({
    translateY: [40, 0],
    scale: [0.97, 1],
    opacity: [0, 1],
    blur: [8, 0],
  });

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="relative bg-black px-6 py-20 lg:px-8"
      style={sectionStyle}
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Label */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-white/[0.06]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-white/15">
            Destaque
          </span>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-white/[0.06]" />
        </div>

        {/* Cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((item) => (
            <FeatureCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ name, description, icon, highlight }: {
  name: string;
  description: string;
  icon: React.ReactNode;
  highlight: boolean;
}) {
  const { ref, style } = useAppleReveal({
    translateY: [50, 0],
    scale: [0.93, 1],
    opacity: [0, 1],
    blur: [10, 0],
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      style={style}
      className={`group relative overflow-hidden rounded-2xl p-8 transition-all duration-500 ${
        highlight
          ? "bg-white/[0.04] border border-white/[0.1] shadow-[0_0_80px_rgba(255,255,255,0.03)]"
          : "bg-white/[0.015] border border-white/[0.04]"
      } hover:border-white/[0.15] hover:bg-white/[0.05]`}
    >
      {/* Highlight glow */}
      {highlight && (
        <>
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full bg-white/[0.06] blur-[60px] animate-glow-pulse" />
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.25em] text-white/50">
              <span className="h-1.5 w-1.5 rounded-full bg-white/60 animate-pulse" />
              TV
            </span>
          </div>
        </>
      )}

      <div className="relative">
        <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl border ${
          highlight
            ? "border-white/[0.12] bg-white/[0.06] text-white/60"
            : "border-white/[0.06] bg-white/[0.02] text-white/20"
        } transition-colors duration-500 group-hover:text-white/50`}>
          {icon}
        </div>

        <h3 className={`text-[18px] font-bold tracking-tight ${
          highlight ? "text-white/90" : "text-white/50"
        } transition-colors duration-500 group-hover:text-white`}>
          {name}
        </h3>

        <p className={`mt-2 text-[13px] font-light ${
          highlight ? "text-white/35" : "text-white/20"
        } transition-colors duration-500 group-hover:text-white/35`}>
          {description}
        </p>
      </div>
    </div>
  );
}
