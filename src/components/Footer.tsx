"use client";

import { siteConfig } from "@/data/site";
import { useAppleReveal } from "@/lib/useScrollReveal";

export default function Footer() {
  const { ref, style } = useAppleReveal({
    translateY: [20, 0],
    scale: [1, 1],
    opacity: [0, 1],
    blur: [4, 0],
  });

  return (
    <footer
      ref={ref as React.RefObject<HTMLElement>}
      className="relative bg-black px-6 py-12 lg:px-8"
      style={style}
    >
      <div className="divider absolute top-0 left-0 right-0" />

      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <span className="gradient-text font-sans text-[15px] font-bold">{siteConfig.name}</span>
          <div className="h-3 w-px bg-white/10" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/15">
            Founder — <a href="https://visioncompany.ai" target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-white/30">Vision AI</a> & <a href="https://wisercorporate.com" target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-white/30">Wiser Corporate</a>
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.15em] text-white/10">
          &copy; {new Date().getFullYear()} &mdash; Todos os direitos reservados
        </span>
      </div>
    </footer>
  );
}
