"use client";

import { useEffect } from "react";

/**
 * Mounts IntersectionObserver for `.animate-on-scroll` elements
 * and parallax scroll tracking for `[data-parallax]` elements.
 * Render once at the page level — no children needed.
 */
export default function ScrollAnimations() {
  useEffect(() => {
    // 1. Scroll-triggered reveal for .animate-on-scroll elements
    const revealTargets = document.querySelectorAll(".animate-on-scroll");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));

    // 2. Parallax scroll tracking for [data-parallax] elements
    const parallaxEls = document.querySelectorAll<HTMLElement>("[data-parallax]");
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          const y = String(window.scrollY);
          parallaxEls.forEach((el) => {
            el.style.setProperty("--scroll-y", y);
          });
          ticking = false;
        });
        ticking = true;
      }
    }

    if (parallaxEls.length > 0) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    return () => {
      revealObserver.disconnect();
      if (parallaxEls.length > 0) {
        window.removeEventListener("scroll", onScroll);
      }
    };
  }, []);

  return null;
}
