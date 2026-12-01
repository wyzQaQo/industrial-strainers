"use client";
/**
 * Scroll-triggered reveal adapted from react-bits FadeContent:
 * https://github.com/davidhdev/react-bits/tree/main/src/content/Animations/FadeContent
 * Uses IntersectionObserver instead of GSAP so the Workers bundle stays light.
 * Honors prefers-reduced-motion via the `.reveal` CSS rules.
 */
import { useEffect, useRef, type ReactNode } from "react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Progressive enhancement: only arm the hidden state when JS is running
    // and the browser supports IntersectionObserver, so SSR/no-JS content
    // and full-page captures never render blank.
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("reveal");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}
