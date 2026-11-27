"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Cassie Evans (GSAP ScrollSmoother) inspired provider:
 * - Buttery inertia momentum scroll across the whole application
 * - data-speed: smooth parallax at custom speeds (e.g. data-speed="0.8" or "1.25")
 * - data-lag: elastic inertia lag trailing behind scroll (e.g. data-lag="0.3")
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Initialize Lenis smooth scroller
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    // Connect Lenis scroll events to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // 2. Set up Cassie Evans ScrollSmoother effects (speed & lag)
    const ctx = gsap.context(() => {
      // Parallax elements with data-speed
      const speedEls = document.querySelectorAll<HTMLElement>("[data-speed]");
      speedEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute("data-speed") || "1");
        if (speed === 1 || isNaN(speed)) return;
        
        const yOffset = (1 - speed) * 80;
        gsap.fromTo(
          el,
          { y: -yOffset },
          {
            y: yOffset,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });

      // Lag elements with data-lag (Cassie Evans inertial trailing)
      const lagEls = document.querySelectorAll<HTMLElement>("[data-lag]");
      if (lagEls.length > 0) {
        const lagSetters = Array.from(lagEls).map((el) => {
          const lag = parseFloat(el.getAttribute("data-lag") || "0.2");
          return {
            setter: gsap.quickTo(el, "y", {
              duration: Math.max(lag * 1.6, 0.3),
              ease: "power2.out",
            }),
            lag,
          };
        });

        lenis.on("scroll", ({ velocity }: { velocity: number }) => {
          const clamped = Math.max(Math.min(velocity * 0.7, 35), -35);
          lagSetters.forEach(({ setter, lag }) => {
            setter(clamped * lag * 3.5);
          });
        });
      }
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return <>{children}</>;
}
