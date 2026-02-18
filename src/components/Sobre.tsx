"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/data/site";
import { useScrollReveal, useParallax, useAppleReveal, useTextReveal } from "@/lib/useScrollReveal";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2200;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * target));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

function AppleCard({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, style } = useAppleReveal({
    translateY: [60, 0],
    scale: [0.94, 1],
    opacity: [0, 1],
    blur: [10, 0],
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={className}
      style={style}
    >
      {children}
    </div>
  );
}

function TextRevealParagraph({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  const { ref, wordOpacities } = useTextReveal(words.length);

  return (
    <p ref={ref as React.RefObject<HTMLParagraphElement>} className={className}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block transition-colors duration-100"
          style={{
            opacity: wordOpacities[i],
            filter: wordOpacities[i] < 0.5 ? `blur(${(1 - wordOpacities[i]) * 2}px)` : "none",
          }}
        >
          {word}{i < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}

export default function Sobre() {
  const { ref, visible } = useScrollReveal(0.05);
  const { ref: parallaxRef, offset } = useParallax();
  const { ref: headerApple, style: headerStyle } = useAppleReveal({
    translateY: [100, 0],
    scale: [0.9, 1],
    opacity: [0, 1],
    blur: [15, 0],
  });

  const stats = [
    { value: 10, suffix: "+", label: "Anos de experiencia", desc: "Construindo produtos digitais" },
    { value: 50, suffix: "+", label: "Projetos entregues", desc: "Para startups e enterprises" },
    { value: 24, suffix: "h", label: "Tempo de resposta", desc: "Comunicacao agil e direta" },
  ];

  return (
    <section
      id="sobre"
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLElement | null>).current = el;
        (parallaxRef as React.MutableRefObject<HTMLElement | null>).current = el;
      }}
      className="relative overflow-hidden bg-[#030303] px-6 py-24 md:py-44 lg:px-8"
    >
      <div className="divider absolute top-0 left-0 right-0" />

      {/* Background patterns */}
      <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-30" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[800px] rounded-full animate-glow-pulse"
        style={{
          background: "radial-gradient(circle, white, transparent 60%)",
          transform: `translate(-50%, -50%) translateY(${(offset - 0.5) * -40}px)`,
          opacity: 0.03,
        }}
      />

      {/* Vertical decorative lines */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
        <div className="absolute left-[90%] top-0 h-full w-px bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1200px]">
        {/* Header — Apple scale+blur reveal */}
        <div
          ref={(el) => {
            (headerApple as React.MutableRefObject<HTMLElement | null>).current = el;
          }}
          style={headerStyle}
        >
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">01</span>
            <div className="h-px w-8 bg-white/10" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/20">Sobre</span>
          </div>
          <h2 className="mt-6 gradient-text font-sans text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl">
            Quem sou
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="mt-20 grid gap-4 md:grid-cols-12 md:auto-rows-[minmax(180px,auto)]">
          {/* Photo — left side, large */}
          <AppleCard className="md:col-span-5 md:row-span-2">
            <div className="gradient-border card-hover group relative overflow-hidden rounded-2xl bg-white/[0.015] h-full">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10" />
              <img
                src="/diego.png"
                alt="Diego Castro"
                className="h-full w-full object-cover object-top min-h-[400px] grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-[1.03]"
              />
              {/* Name overlay */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">Founder — Vision AI & Wiser Corporate</p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-white/80">Diego Castro</p>
              </div>
              {/* Corner accent */}
              <div className="absolute top-6 right-6 z-20 h-8 w-8 rounded-full border border-white/[0.1] bg-white/[0.05] backdrop-blur-md flex items-center justify-center">
                <span className="gradient-text text-[11px] font-bold">DC</span>
              </div>
            </div>
          </AppleCard>

          {/* Bio — right side with text reveal */}
          <AppleCard className="md:col-span-7 md:row-span-2" delay={100}>
            <div className="gradient-border card-hover group relative overflow-hidden rounded-2xl bg-white/[0.015] p-6 sm:p-8 md:p-10 h-full">
              <div className="bg-dots absolute inset-0 opacity-20" />
              <div className="gradient-radial-center pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-8">
                  <div className="h-8 w-8 rounded-lg border border-white/[0.06] bg-white/[0.03] flex items-center justify-center">
                    <svg className="h-4 w-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" />
                    </svg>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/20">Manifesto</span>
                </div>
                {siteConfig.about.map((paragraph, i) => (
                  <TextRevealParagraph
                    key={i}
                    text={paragraph}
                    className="mt-5 first:mt-0 text-[16px] font-light leading-[2] text-white/40"
                  />
                ))}
              </div>
            </div>
          </AppleCard>

          {/* Companies */}
          {siteConfig.companies.map((company, i) => {
            const isExternal = company.url !== "#";
            const isSharkTank = company.tagline === "Shark Tank Brasil";
            const Tag = isExternal ? "a" : "div";
            const linkProps = isExternal ? { href: company.url, target: "_blank" as const, rel: "noopener noreferrer" } : {};
            return (
              <AppleCard key={company.name} className="md:col-span-4" delay={i * 100}>
                <Tag
                  {...linkProps}
                  className={`gradient-border card-hover group relative overflow-hidden rounded-2xl p-8 block h-full ${
                    isSharkTank
                      ? "bg-white/[0.04] border border-white/[0.1] shadow-[0_0_60px_rgba(255,255,255,0.03)]"
                      : "bg-white/[0.015]"
                  }`}
                >
                  {isSharkTank && (
                    <div className="absolute -top-16 left-1/2 -translate-x-1/2 h-32 w-32 rounded-full bg-white/[0.05] blur-[50px] animate-glow-pulse" />
                  )}
                  <div className="gradient-radial-center pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <div className="relative flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`h-10 w-10 rounded-xl border flex items-center justify-center overflow-hidden ${
                            isSharkTank
                              ? "border-white/[0.12] bg-white/[0.06]"
                              : "border-white/[0.08] bg-white/[0.03]"
                          }`}>
                            {company.logo ? (
                              <img src={company.logo} alt={`${company.name} logo`} className="h-7 w-7 object-contain" />
                            ) : (
                              <img src="/logo-premiapao.svg" alt="PremiaPão logo" className="h-7 w-7 object-contain" />
                            )}
                          </div>
                          <div>
                            <p className={`text-lg font-bold tracking-tight group-hover:text-white transition-colors duration-500 ${isSharkTank ? "text-white/90" : "text-white/80"}`}>{company.name}</p>
                            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/25">{company.role}</p>
                          </div>
                        </div>
                        {isSharkTank && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.06] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.2em] text-white/50">
                            <span className="h-1.5 w-1.5 rounded-full bg-white/60 animate-pulse" />
                            TV
                          </span>
                        )}
                        {isExternal && (
                          <svg className="h-4 w-4 text-white/15 -rotate-45 transition-all duration-500 group-hover:text-white/40 group-hover:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        )}
                      </div>
                      <p className={`mt-4 text-[14px] font-light leading-[1.8] group-hover:text-white/40 transition-colors duration-500 ${isSharkTank ? "text-white/35" : "text-white/30"}`}>{company.description}</p>
                    </div>
                    <p className={`mt-4 font-mono text-[11px] italic group-hover:text-white/25 transition-colors duration-500 ${isSharkTank ? "text-white/25" : "text-white/15"}`}>&ldquo;{company.tagline}&rdquo;</p>
                  </div>
                </Tag>
              </AppleCard>
            );
          })}

          {/* Stats */}
          {stats.map((stat, i) => (
            <AppleCard key={stat.label} className="md:col-span-4" delay={i * 100}>
              <div className="gradient-border card-hover group relative overflow-hidden rounded-2xl bg-white/[0.015] p-8 h-full">
                <div className="gradient-radial-center pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <p className="gradient-text text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white/40">{stat.label}</p>
                  </div>
                  <p className="mt-4 text-[13px] text-white/15">{stat.desc}</p>
                </div>
              </div>
            </AppleCard>
          ))}
        </div>

        {/* Competências */}
        <CompetenciesSection />

        {/* Formação Acadêmica */}
        <EducationSection />

        {/* Stack */}
        <StackSection />
      </div>
    </section>
  );
}

function CompetenciesSection() {
  const { ref, style } = useAppleReveal({
    translateY: [40, 0],
    scale: [0.97, 1],
    opacity: [0, 1],
    blur: [6, 0],
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="mt-24"
      style={style}
    >
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/15">Competências</span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
      </div>
      <div className="flex flex-wrap gap-3">
        {siteConfig.competencies.map((comp) => (
          <span
            key={comp}
            className="group cursor-default rounded-full border border-white/[0.08] bg-white/[0.03] px-7 py-3.5 text-[13px] font-medium text-white/40 transition-all duration-500 hover:border-white/25 hover:bg-white/[0.06] hover:text-white hover:shadow-[0_0_40px_rgba(255,255,255,0.05)]"
          >
            {comp}
          </span>
        ))}
      </div>
    </div>
  );
}

function EducationSection() {
  const { ref, style } = useAppleReveal({
    translateY: [40, 0],
    scale: [0.97, 1],
    opacity: [0, 1],
    blur: [6, 0],
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="mt-16"
      style={style}
    >
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/15">Formação</span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {siteConfig.education.map((edu) => (
          <div
            key={edu.degree}
            className="gradient-border card-hover group relative overflow-hidden rounded-2xl bg-white/[0.015] p-6"
          >
            <div className="gradient-radial-center pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            <div className="relative">
              <div className="h-8 w-8 rounded-lg border border-white/[0.06] bg-white/[0.03] flex items-center justify-center mb-4">
                <svg className="h-4 w-4 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                </svg>
              </div>
              <p className="text-[14px] font-semibold text-white/60 group-hover:text-white/80 transition-colors duration-500">{edu.degree}</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-white/20">{edu.institution}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StackSection() {
  const { ref, style } = useAppleReveal({
    translateY: [40, 0],
    scale: [0.97, 1],
    opacity: [0, 1],
    blur: [6, 0],
  });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="mt-16"
      style={style}
    >
      <div className="flex items-center gap-4 mb-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/15">Stack</span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/[0.06] to-transparent" />
      </div>
      <div className="flex flex-wrap gap-3">
        {siteConfig.stack.map((tech) => (
          <span
            key={tech}
            className="group cursor-default rounded-full border border-white/[0.05] bg-white/[0.015] px-7 py-3.5 text-[13px] font-medium text-white/25 transition-all duration-500 hover:border-white/20 hover:bg-white/[0.05] hover:text-white hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
