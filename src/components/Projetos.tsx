"use client";

import { projects } from "@/data/site";
import { useScrollReveal, useParallax, useAppleReveal } from "@/lib/useScrollReveal";
import { useRef } from "react";

function AppleCard({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, style } = useAppleReveal({
    translateY: [80, 0],
    scale: [0.92, 1],
    opacity: [0, 1],
    blur: [12, 0],
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={{
        ...style,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default function Projetos() {
  const { ref, visible } = useScrollReveal(0.1);
  const { ref: parallaxRef, offset } = useParallax();
  const headerRef = useRef<HTMLDivElement>(null);
  const { ref: headerApple, style: headerStyle } = useAppleReveal({
    translateY: [100, 0],
    scale: [0.9, 1],
    opacity: [0, 1],
    blur: [15, 0],
  });

  const isEmpty = projects.length === 0;

  return (
    <section
      id="projetos"
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        (parallaxRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative bg-black px-6 py-24 md:py-44 lg:px-8"
    >
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-20" />
      <div
        className="gradient-mesh pointer-events-none absolute inset-0"
        style={{ transform: `translateY(${(offset - 0.5) * -30}px)` }}
      />

      <div className="relative mx-auto max-w-[1200px]">
        {/* Header — Apple scale+blur reveal */}
        <div
          ref={(el) => {
            (headerApple as React.MutableRefObject<HTMLElement | null>).current = el;
          }}
          style={headerStyle}
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">02</span>
            <div className="h-px w-8 bg-white/10" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">Portfolio</span>
          </div>
          <h2 className="mt-6 gradient-text font-sans text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            Projetos
          </h2>
          <p className="mt-6 max-w-md text-[16px] font-light leading-relaxed text-white/30">
            Produtos construidos com proposito e inteligencia artificial.
          </p>
        </div>

        <div className="mt-20">
          {isEmpty ? (
            <AppleCard delay={200}>
              <div className="gradient-border card-hover group relative overflow-hidden rounded-2xl bg-white/[0.015]">
                <div className="bg-grid-fine absolute inset-0 opacity-30" />
                <div className="gradient-radial-center pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

                <div className="relative px-10 py-20 md:px-20 md:py-28">
                  <div className="flex flex-col items-center text-center md:flex-row md:text-left md:items-start md:gap-16">
                    {/* Left visual */}
                    <div className="relative mb-10 md:mb-0 flex-shrink-0">
                      <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                        <svg className="h-10 w-10 text-white/15" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={0.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                        </svg>
                      </div>
                      {/* Orbital decoration */}
                      <div className="absolute -inset-4 rounded-2xl border border-dashed border-white/[0.03] animate-pulse-soft" />
                    </div>

                    {/* Right content */}
                    <div>
                      <h3 className="text-3xl font-light text-white/50 md:text-4xl">
                        Em construcao<span className="text-outline">.</span>
                      </h3>
                      <p className="mt-5 max-w-md text-[15px] font-light leading-[1.8] text-white/20">
                        Cases detalhados com metricas reais estao sendo preparados.
                        Enquanto isso, vamos conversar sobre o seu projeto.
                      </p>
                      <a
                        href="#contato"
                        onClick={(e) => { e.preventDefault(); document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" }); }}
                        className="group/btn mt-10 inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.02] px-8 py-3.5 text-[13px] font-medium text-white/50 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.05] hover:text-white hover:scale-[1.02]"
                      >
                        Iniciar conversa
                        <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </AppleCard>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, i) => (
                <AppleCard key={project.title} delay={i * 150}>
                  <a
                    href={project.url || "#"}
                    target={project.url ? "_blank" : undefined}
                    rel={project.url ? "noopener noreferrer" : undefined}
                    className="gradient-border card-hover group block overflow-hidden rounded-2xl bg-white/[0.015]"
                  >
                    {project.image && (
                      <div className="aspect-video overflow-hidden">
                        <img src={project.image} alt={project.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                      </div>
                    )}
                    <div className="p-8">
                      <h3 className="text-xl font-semibold text-white/80 transition-colors group-hover:text-white">{project.title}</h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/30">{project.description}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-white/[0.05] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-white/25">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </a>
                </AppleCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
