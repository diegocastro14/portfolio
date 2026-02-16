"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function useParallax() {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  const onScroll = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
    setOffset(Math.max(0, Math.min(1, progress)));
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  return { ref, offset };
}

/**
 * Continuous scroll progress (0→1) for an element relative to viewport.
 * Uses rAF-throttled scroll for smooth 60fps animations (Apple-style).
 */
export function useScrollProgress(options: { start?: number; end?: number } = {}) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);

  const { start = 0, end = 1 } = options;

  useEffect(() => {
    let ticking = false;

    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const raw = (windowHeight - rect.top) / (windowHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, raw));
      const mapped = (clamped - start) / (end - start);
      setProgress(Math.max(0, Math.min(1, mapped)));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafRef.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [start, end]);

  return { ref, progress };
}

/**
 * Apple-style scroll-linked element transform.
 * Returns inline style object driven by scroll progress.
 */
export function useAppleReveal(options: {
  translateY?: [number, number];
  scale?: [number, number];
  opacity?: [number, number];
  blur?: [number, number];
  rotate?: [number, number];
} = {}) {
  const {
    translateY = [60, 0],
    scale = [0.95, 1],
    opacity = [0, 1],
    blur = [8, 0],
    rotate = [0, 0],
  } = options;

  const ref = useRef<HTMLElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: `translateY(${translateY[0]}px) scale(${scale[0]}) rotate(${rotate[0]}deg)`,
    opacity: opacity[0],
    filter: `blur(${blur[0]}px)`,
    willChange: "transform, opacity, filter",
  });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Element enters when its top crosses bottom of viewport
      // Fully visible when it reaches ~30% from top
      const raw = 1 - (rect.top - windowHeight * 0.7) / (windowHeight * 0.5);
      const t = easeOutExpo(Math.max(0, Math.min(1, raw)));

      setStyle({
        transform: `translateY(${lerp(translateY[0], translateY[1], t)}px) scale(${lerp(scale[0], scale[1], t)}) rotate(${lerp(rotate[0], rotate[1], t)}deg)`,
        opacity: lerp(opacity[0], opacity[1], t),
        filter: `blur(${lerp(blur[0], blur[1], t)}px)`,
        willChange: t > 0 && t < 1 ? "transform, opacity, filter" : "auto",
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafRef.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [translateY, scale, opacity, blur, rotate]);

  return { ref, style };
}

/**
 * Apple-style word-by-word text reveal based on scroll position.
 * Returns an array of opacities (0→1) for each word.
 */
export function useTextReveal(wordCount: number) {
  const ref = useRef<HTMLElement>(null);
  const [wordOpacities, setWordOpacities] = useState<number[]>(
    Array(wordCount).fill(0)
  );
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // Progress: 0 when element enters viewport, 1 when it reaches middle
      const raw = 1 - (rect.top - windowHeight * 0.6) / (windowHeight * 0.5);
      const progress = Math.max(0, Math.min(1, raw));

      const opacities = Array.from({ length: wordCount }, (_, i) => {
        const wordStart = i / wordCount;
        const wordEnd = (i + 1) / wordCount;
        const wordProgress = (progress - wordStart) / (wordEnd - wordStart);
        return Math.max(0.08, Math.min(1, wordProgress));
      });

      setWordOpacities(opacities);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafRef.current = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [wordCount]);

  return { ref, wordOpacities };
}

/**
 * Easing functions for scroll-driven animations.
 */
export const ease = {
  out: (t: number) => 1 - Math.pow(1 - t, 3),
  inOut: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  outExpo: (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  outBack: (t: number) => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  },
};

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/**
 * Interpolate between two values based on scroll progress.
 */
export function lerp(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}
