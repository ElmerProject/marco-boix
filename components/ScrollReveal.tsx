"use client";

import { useEffect, useRef } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  /** When true, wrapper only triggers children — does not animate itself */
  triggerOnly?: boolean;
}

export default function ScrollReveal({ children, className = "", threshold = 0.15, triggerOnly = false }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!triggerOnly) {
            el.classList.add("is-visible");
          }
          // Also reveal child animate-on-scroll elements (for staggered cards)
          el.querySelectorAll(".animate-on-scroll").forEach((child) => {
            child.classList.add("is-visible");
          });
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [threshold, triggerOnly]);

  return (
    <div ref={ref} className={`${triggerOnly ? "" : "animate-on-scroll "}${className}`}>
      {children}
    </div>
  );
}
