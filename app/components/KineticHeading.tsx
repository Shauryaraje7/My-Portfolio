"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface KineticHeadingProps {
  text: string;
  className?: string;
  accentIndices?: number[];
  accentColor?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

/**
 * Cassie Evans (GSAP) inspired kinetic lag typography:
 * Characters subtly stretch and lag based on scroll velocity,
 * creating an elastic fluid motion while scrolling down or up.
 */
export default function KineticHeading({
  text,
  className = "",
  tag = "h2",
  accentIndices = [],
  accentColor = "var(--accent)",
}: KineticHeadingProps) {
  const containerRef = useRef<HTMLElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const charElements = charsRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!charElements.length) return;

    // Set up quickTo setters for 120fps GPU performance
    const setters = charElements.map((char, index) => {
      // Elastic trail duration increasing slightly per letter (Cassie Evans style)
      return gsap.quickTo(char, "y", {
        duration: 0.4 + (index % 12) * 0.035,
        ease: "power2.out",
      });
    });

    let currentVelocity = 0;
    let tickerActive = false;

    const onScroll = () => {
      const lenis = window.__lenis;
      if (lenis) {
        currentVelocity = lenis.velocity || 0;
      }

      // Clamp velocity to prevent extreme overflow
      const clampedVelocity = Math.max(Math.min(currentVelocity * 0.8, 30), -30);

      setters.forEach((setY, i) => {
        // Lag factor increases across the word sequence
        const lagMultiplier = 0.15 + (i % 15) * 0.04;
        setY(clampedVelocity * lagMultiplier);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    // When scrolling stops, spring back to baseline
    const interval = setInterval(() => {
      if (Math.abs(currentVelocity) > 0.01) {
        currentVelocity *= 0.85;
        if (Math.abs(currentVelocity) < 0.05) currentVelocity = 0;
        setters.forEach((setY) => setY(0));
      }
    }, 100);

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(interval);
    };
  }, [text]);

  const Tag = tag;
  const words = text.split(" ");
  let globalCharIndex = 0;

  return (
    <Tag ref={containerRef as any} className={`select-none ${className}`}>
      {words.map((word, wordIdx) => {
        const isWordAccented = accentIndices.includes(wordIdx);
        return (
          <span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.28em] will-change-transform">
            {word.split("").map((char) => {
              const charIdx = globalCharIndex++;
              return (
                <span
                  key={charIdx}
                  ref={(el) => {
                    charsRef.current[charIdx] = el;
                  }}
                  className="inline-block transition-colors duration-200 will-change-transform"
                  style={{
                    color: isWordAccented ? accentColor : undefined,
                  }}
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
