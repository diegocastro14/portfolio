"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { label: "Servicos", href: "#servicos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Trajetoria", href: "#trajetoria" },
  { label: "Contato", href: "#contato" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ease-[var(--easing-apple)] ${
        scrolled ? "glass-strong" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-6 lg:px-8">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          className="group relative font-sans text-[18px] font-bold tracking-tight text-white"
        >
          <span className="gradient-text">DC</span>
          <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-white/50 to-transparent transition-all duration-500 group-hover:w-full" />
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`relative font-mono text-[11px] font-medium uppercase tracking-[0.2em] transition-all duration-500 ${
                activeSection === link.href.slice(1)
                  ? "text-white"
                  : "text-white/25 hover:text-white/60"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-2 left-0 h-px bg-gradient-to-r from-white/50 to-transparent transition-all duration-500 ${
                  activeSection === link.href.slice(1) ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
          <button
            onClick={() => scrollTo("#contato")}
            className="ml-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-6 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-white/40 backdrop-blur-sm transition-all duration-500 hover:border-white/20 hover:bg-white/[0.05] hover:text-white"
          >
            Contato
          </button>
        </div>

        <button
          className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span className={`block h-px w-5 bg-white transition-all duration-500 ${mobileOpen ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-white transition-all duration-500 ${mobileOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 top-[72px] flex flex-col items-center justify-center gap-12 bg-black/98 backdrop-blur-2xl md:hidden">
          <div className="pointer-events-none absolute inset-0 bg-dots opacity-10" />
          {navLinks.map((link, i) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="relative text-3xl font-light tracking-wide text-white/60 transition-all duration-500 hover:text-white"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {link.label}
              <span className="absolute -left-8 top-1/2 -translate-y-1/2 font-mono text-[10px] text-white/15">0{i + 1}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
