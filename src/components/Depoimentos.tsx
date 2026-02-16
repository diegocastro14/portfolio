"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/site";

export default function Depoimentos() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (testimonials.length < 2) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // Nao renderizar se nao tem depoimentos
  if (testimonials.length < 2) return null;

  const t = testimonials[current];

  return (
    <section
      id="depoimentos"
      ref={ref}
      className="bg-[var(--color-surface-base)] px-6 py-24 md:px-8"
    >
      <div
        className={`mx-auto max-w-[720px] text-center transition-all duration-[350ms] ease-[var(--easing-default)] ${visible ? "opacity-100" : "opacity-0"}`}
      >
        <p className="text-xl italic text-[var(--color-text-primary)] md:text-2xl">
          &ldquo;{t.quote}&rdquo;
        </p>
        <p className="mt-6 text-sm font-medium text-[var(--color-text-secondary)]">
          &mdash; {t.author}, {t.role}, {t.company}
        </p>

        {/* Dots */}
        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="h-2 w-2 rounded-full transition-colors duration-200"
              style={{
                background:
                  i === current
                    ? "var(--color-accent-primary)"
                    : "var(--color-text-tertiary)",
              }}
              aria-label={`Depoimento ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
