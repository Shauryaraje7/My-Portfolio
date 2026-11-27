"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { ArrowRight, Mail, ChevronDown, Sparkles, Layers, Cpu, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/app/data/portfolio";

declare global {
  interface Window {
    __unlockHero?: (targetId?: string) => void;
    __resetHero?: () => void;
  }
}

/* Floating code snippet orbiting the hero */
function CodeOrbit({
  delay = 0,
  top,
  left,
  right,
  code,
}: {
  delay?: number;
  top?: string;
  left?: string;
  right?: string;
  code: string;
}) {
  return (
    <div
      className="absolute font-mono text-[10px] text-white/30 bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm px-3 py-1.5 rounded-md select-none z-20 hidden lg:block"
      style={{ top, left, right, animation: `floatOrbit 6s ease-in-out ${delay}s infinite` }}
    >
      {code}
    </div>
  );
}

export default function ContinuousHero() {
  const heroWrapperRef = useRef<HTMLDivElement>(null);
  const slide1Ref = useRef<HTMLDivElement>(null);
  const slide2Ref = useRef<HTMLDivElement>(null);
  
  const [currentSlide, setCurrentSlide] = useState<0 | 1>(0);
  const [isUnlocked, setIsUnlocked] = useState(false);
  
  const isAnimatingRef = useRef(false);
  const currentSlideRef = useRef<0 | 1>(0);
  const isUnlockedRef = useRef(false);
  const observerRef = useRef<Observer | null>(null);

  currentSlideRef.current = currentSlide;
  isUnlockedRef.current = isUnlocked;

  // 1. Transition between Slide 1 and Slide 2 (GSAP Observer curtain wipe)
  const goToSlide = useCallback((targetIndex: 0 | 1, direction: 1 | -1) => {
    if (isAnimatingRef.current) return;
    if (currentSlideRef.current === targetIndex) return;

    isAnimatingRef.current = true;
    const fromIndex = currentSlideRef.current;
    const toIndex = targetIndex;

    const sections = [slide1Ref.current, slide2Ref.current];
    const prevSection = sections[fromIndex];
    const nextSection = sections[toIndex];

    if (!prevSection || !nextSection) {
      isAnimatingRef.current = false;
      return;
    }

    const prevOuter = prevSection.querySelector(".gh-outer");
    const prevInner = prevSection.querySelector(".gh-inner");
    const prevBg = prevSection.querySelector(".gh-bg");

    const nextOuter = nextSection.querySelector(".gh-outer");
    const nextInner = nextSection.querySelector(".gh-inner");
    const nextBg = nextSection.querySelector(".gh-bg");
    const nextHeadings = nextSection.querySelectorAll(".gh-stagger");

    const dFactor = direction === -1 ? -1 : 1;

    // Timeline for the signature counter-wipe
    const tl = gsap.timeline({
      defaults: { duration: 1.15, ease: "power2.inOut" },
      onComplete: () => {
        isAnimatingRef.current = false;
        setCurrentSlide(toIndex);
      },
    });

    // Send previous slide back
    gsap.set(prevSection, { zIndex: 1 });
    if (prevBg) {
      tl.to(prevBg, { yPercent: -12 * dFactor }, 0);
    }

    // Bring next slide forward with opposite yPercent wrappers
    gsap.set(nextSection, { zIndex: 2, visibility: "visible" });

    if (nextOuter && nextInner) {
      tl.fromTo(
        nextOuter,
        { yPercent: 100 * dFactor },
        { yPercent: 0 },
        0
      ).fromTo(
        nextInner,
        { yPercent: -100 * dFactor },
        { yPercent: 0 },
        0
      );
    }

    if (nextBg) {
      tl.fromTo(
        nextBg,
        { yPercent: 12 * dFactor },
        { yPercent: 0 },
        0
      );
    }

    if (nextHeadings.length) {
      tl.fromTo(
        nextHeadings,
        { autoAlpha: 0, y: 35 * dFactor },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power2.out",
        },
        0.35
      );
    }
  }, []);

  // 2. Unlock: curtain slides up and enables full-page scrolling
  const unlockHero = useCallback((targetId?: string) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const el = heroWrapperRef.current;
    if (!el) {
      isAnimatingRef.current = false;
      return;
    }

    // Slide up the continuous hero overlay to reveal the portfolio
    gsap.to(el, {
      yPercent: -100,
      duration: 1.0,
      ease: "power2.inOut",
      onComplete: () => {
        document.body.style.overflow = "";
        if (window.__lenis) {
          window.__lenis.start();
        }
        setIsUnlocked(true);
        isUnlockedRef.current = true;
        isAnimatingRef.current = false;

        const scrollTarget = targetId || "#work";
        if (window.__lenis) {
          window.__lenis.scrollTo(scrollTarget, { duration: 0.8 });
        } else {
          document.querySelector(scrollTarget)?.scrollIntoView({ behavior: "smooth" });
        }
      },
    });
  }, []);

  // 3. Reset / Lock: bring continuous hero back down
  const resetHero = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.__lenis) {
      window.__lenis.stop();
      window.__lenis.scrollTo(0, { immediate: true });
    }
    document.body.style.overflow = "hidden";

    const el = heroWrapperRef.current;
    if (el) {
      gsap.to(el, {
        yPercent: 0,
        duration: 0.9,
        ease: "power2.inOut",
        onComplete: () => {
          setIsUnlocked(false);
          isUnlockedRef.current = false;
          isAnimatingRef.current = false;
          goToSlide(0, -1);
        },
      });
    }
  }, [goToSlide]);

  // Expose global helpers for Navbar clicks
  useEffect(() => {
    window.__unlockHero = unlockHero;
    window.__resetHero = resetHero;
    return () => {
      delete window.__unlockHero;
      delete window.__resetHero;
    };
  }, [unlockHero, resetHero]);

  // 4. Setup GSAP Observer and strict scroll locking
  useEffect(() => {
    gsap.registerPlugin(Observer);

    // Initial state: Lock body scroll until Slide 2 completes
    document.body.style.overflow = "hidden";
    if (window.__lenis) {
      window.__lenis.stop();
    }

    // Set initial slide positions
    if (slide1Ref.current && slide2Ref.current) {
      gsap.set(slide1Ref.current, { zIndex: 2, visibility: "visible" });
      gsap.set(slide2Ref.current, { zIndex: 1, visibility: "hidden" });

      const s2Outer = slide2Ref.current.querySelector(".gh-outer");
      const s2Inner = slide2Ref.current.querySelector(".gh-inner");
      if (s2Outer) gsap.set(s2Outer, { yPercent: 100 });
      if (s2Inner) gsap.set(s2Inner, { yPercent: -100 });
    }

    // Observer instance with strict event capture
    const obs = Observer.create({
      target: window,
      type: "wheel,touch,pointer",
      wheelSpeed: -1,
      tolerance: 15,
      preventDefault: true, // PREVENTS standard page scrolling while hero is active
      onDown: () => {
        // Scroll Up
        if (isUnlockedRef.current) {
          // If at the very top of the page and scrolling up, re-engage continuous hero
          if (window.scrollY <= 5 && !isAnimatingRef.current) {
            resetHero();
          }
          return;
        }

        if (isAnimatingRef.current) return;

        if (currentSlideRef.current === 1) {
          goToSlide(0, -1);
        }
      },
      onUp: () => {
        // Scroll Down
        if (isUnlockedRef.current) return; // Allow normal page scroll once unlocked
        if (isAnimatingRef.current) return;

        if (currentSlideRef.current === 0) {
          // Slide 1 -> Slide 2 (Curtain Wipe)
          goToSlide(1, 1);
        } else if (currentSlideRef.current === 1) {
          // Slide 2 -> Unlock and enter full portfolio
          unlockHero("#work");
        }
      },
    });

    observerRef.current = obs;

    return () => {
      obs.kill();
      document.body.style.overflow = "";
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [goToSlide, unlockHero, resetHero]);

  return (
    <>
      {/* Fixed Fullscreen Continuous Hero Layer */}
      <div
        ref={heroWrapperRef}
        id="hero"
        className="fixed inset-0 w-full h-[100svh] z-40 overflow-hidden select-none bg-[var(--bg-primary)] will-change-transform"
      >
        {/* ========================================================
            SLIDE 1: The Master Hero (GSAP Observer Screen 1)
            ======================================================== */}
        <div
          ref={slide1Ref}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <div className="gh-outer w-full h-full overflow-hidden">
            <div className="gh-inner w-full h-full overflow-hidden relative">
              {/* Background Layer with Video & Ambient Gradients */}
              <div className="gh-bg absolute inset-0 w-full h-full will-change-transform">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-80"
                  src="/assets/hero viddeo/anime one.mp4"
                />
                <div className="absolute inset-0 bg-[#050505]/75" />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(5,5,5,0.7) 0%, transparent 40%, transparent 60%, #050505 100%)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at center, transparent 15%, rgba(5,5,5,0.9) 90%)",
                  }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-[60%] pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 50% at 50% 10%, rgba(0,255,136,0.14) 0%, transparent 70%)",
                  }}
                />
              </div>

              {/* Orbiting Code Snippets */}
              <CodeOrbit top="18%" left="6%" code="React · Next.js 16" delay={0.2} />
              <CodeOrbit top="24%" right="6%" code="TypeScript · Node.js" delay={1.4} />
              <CodeOrbit top="68%" left="5%" code="React Native · Expo" delay={0.8} />
              <CodeOrbit top="74%" right="7%" code="AWS · Cloud Architecture" delay={2.1} />

              {/* Main Content */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center container-main px-4 pt-16 pb-20">
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                  {/* Status pill */}
                  <div className="gh-stagger mb-5 inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.18em] text-[var(--text-secondary)] border border-[var(--border-subtle)] px-4 py-2 bg-black/60 backdrop-blur-md rounded-full shadow-lg">
                    <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent)] animate-glow-pulse" />
                    {personalInfo.status}
                  </div>

                  {/* Name */}
                  <h1
                    className="gh-stagger font-display font-black tracking-wider uppercase text-white mb-4"
                    style={{
                      fontSize: "clamp(2.5rem, 6.5vw, 5.5rem)",
                      lineHeight: "1.08",
                    }}
                  >
                    <span className="text-gradient drop-shadow-[0_0_35px_rgba(0,255,136,0.3)]">
                      {personalInfo.name}
                    </span>
                  </h1>

                  {/* Tagline */}
                  <p
                    className="gh-stagger font-display font-bold text-white/95 leading-tight tracking-tight max-w-3xl mb-4"
                    style={{ fontSize: "clamp(1.4rem, 3.8vw, 2.75rem)" }}
                  >
                    I build{" "}
                    <span className="text-gradient">digital products</span>, not
                    just projects.
                  </p>

                  {/* Subheadline */}
                  <p className="gh-stagger text-white/60 text-[15px] md:text-[18px] leading-[1.7] max-w-[650px] mb-8">
                    {personalInfo.subheadline}
                  </p>

                  {/* CTAs */}
                  <div className="gh-stagger flex flex-wrap gap-4 justify-center mb-10">
                    <button
                      onClick={() => goToSlide(1, 1)}
                      className="btn-primary group gap-2 px-8 py-[14px] text-[11px] rounded-md font-bold"
                    >
                      Explore Vision
                      <ArrowRight
                        size={15}
                        className="group-hover:translate-x-1 transition-transform duration-200"
                      />
                    </button>
                    <button
                      onClick={() => unlockHero("#work")}
                      className="btn-ghost group gap-2 px-8 py-[14px] text-[11px] bg-black/50 backdrop-blur-sm border border-white/10 hover:border-[var(--accent)] rounded-md"
                    >
                      View Projects
                      <ArrowUpRight size={14} />
                    </button>
                  </div>

                  {/* Core Stack */}
                  <div className="gh-stagger flex flex-wrap justify-center gap-2 max-w-xl">
                    {personalInfo.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="tech-pill px-3.5 py-1.5 bg-black/40 border border-white/5 hover:border-[rgba(0,255,136,0.3)] hover:text-[var(--accent)] transition-all duration-200 rounded-md backdrop-blur-sm text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            SLIDE 2: The Architect & Vision Showcase (GSAP Observer Screen 2)
            ======================================================== */}
        <div
          ref={slide2Ref}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          <div className="gh-outer w-full h-full overflow-hidden">
            <div className="gh-inner w-full h-full overflow-hidden relative">
              {/* Background Layer: Deep Cyber Nebula */}
              <div
                className="gh-bg absolute inset-0 w-full h-full will-change-transform"
                style={{
                  background:
                    "radial-gradient(ellipse 90% 80% at 50% 20%, #0c1a14 0%, #050807 50%, #020302 100%)",
                }}
              >
                {/* Subtle architectural grid */}
                <div
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(0,255,136,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.15) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 50%, rgba(0,255,136,0.08) 0%, transparent 60%)",
                  }}
                />
              </div>

              {/* Content: 3 Pillars of Craft */}
              <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center container-main px-4 pt-16 pb-20">
                <div className="max-w-5xl mx-auto flex flex-col items-center">
                  {/* Sub-tag */}
                  <div className="gh-stagger mb-3 inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.28em] text-[var(--accent)] border border-[rgba(0,255,136,0.25)] px-3.5 py-1.5 bg-[rgba(0,255,136,0.05)] backdrop-blur-md rounded-full uppercase">
                    <Sparkles size={12} />
                    Continuous Section 02 / 02 · Full-Stack Philosophy
                  </div>

                  {/* Main Heading */}
                  <h2
                    className="gh-stagger font-display font-black tracking-tight text-white uppercase mb-4"
                    style={{
                      fontSize: "clamp(2rem, 5.5vw, 4.2rem)",
                      lineHeight: "1.1",
                    }}
                  >
                    ENGINEERING <span className="text-gradient">SCALE & PRECISION</span>
                  </h2>

                  <p className="gh-stagger text-white/60 text-[15px] md:text-[18px] max-w-2xl mb-10 leading-relaxed">
                    Specialized in full-lifecycle execution — transforming ambitious ideas
                    into production-grade web systems, mobile ecosystems, and automated business platforms.
                  </p>

                  {/* 3 High-Impact Capability Cards */}
                  <div className="gh-stagger grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl text-left mb-10">
                    {/* Card 1 */}
                    <div className="p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] hover:border-[var(--accent)]/40 hover:bg-white/[0.04] transition-all duration-300 backdrop-blur-md group">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.2)] flex items-center justify-center text-[var(--accent)] mb-4 group-hover:scale-105 transition-transform">
                        <Layers size={18} />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-[var(--text-secondary)] uppercase">
                        Pillar 01
                      </span>
                      <h3 className="font-display font-bold text-white text-[17px] mt-1 mb-2">
                        Enterprise Platforms
                      </h3>
                      <p className="text-white/55 text-[13px] leading-relaxed">
                        Multi-tenant school ERPs, role-based access architectures, and real-time data sync built on Next.js & modern SQL.
                      </p>
                    </div>

                    {/* Card 2 */}
                    <div className="p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] hover:border-[var(--accent)]/40 hover:bg-white/[0.04] transition-all duration-300 backdrop-blur-md group">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.2)] flex items-center justify-center text-[var(--accent)] mb-4 group-hover:scale-105 transition-transform">
                        <Cpu size={18} />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-[var(--text-secondary)] uppercase">
                        Pillar 02
                      </span>
                      <h3 className="font-display font-bold text-white text-[17px] mt-1 mb-2">
                        Cross-Platform Mobile
                      </h3>
                      <p className="text-white/55 text-[13px] leading-relaxed">
                        Offline-first React Native & Expo apps with smooth 60fps animations, native sensor integration, and intuitive UX.
                      </p>
                    </div>

                    {/* Card 3 */}
                    <div className="p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] hover:border-[var(--accent)]/40 hover:bg-white/[0.04] transition-all duration-300 backdrop-blur-md group">
                      <div className="w-10 h-10 rounded-lg bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.2)] flex items-center justify-center text-[var(--accent)] mb-4 group-hover:scale-105 transition-transform">
                        <Sparkles size={18} />
                      </div>
                      <span className="text-[10px] font-mono tracking-widest text-[var(--text-secondary)] uppercase">
                        Pillar 03
                      </span>
                      <h3 className="font-display font-bold text-white text-[17px] mt-1 mb-2">
                        Scalable Systems & AI
                      </h3>
                      <p className="text-white/55 text-[13px] leading-relaxed">
                        API orchestration, AI workflow integrations, and AWS infrastructure built to handle growth smoothly.
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="gh-stagger flex flex-wrap gap-4 justify-center">
                    <button
                      onClick={() => unlockHero("#work")}
                      className="btn-primary group gap-2 px-8 py-[14px] text-[11px] rounded-md font-bold"
                    >
                      Enter Featured Work
                      <ChevronDown
                        size={15}
                        className="group-hover:translate-y-1 transition-transform duration-200"
                      />
                    </button>
                    <button
                      onClick={() => goToSlide(0, -1)}
                      className="btn-ghost group gap-2 px-6 py-[14px] text-[11px] bg-black/40 border border-white/10 hover:border-white/30 rounded-md"
                    >
                      ↑ Back to Intro
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            HUD & GSAP Observer Navigation Indicators
            ======================================================== */}
        {/* Right side slide dots */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col items-center gap-3">
          <button
            onClick={() => goToSlide(0, -1)}
            aria-label="Slide 1"
            className="group flex items-center gap-2 cursor-pointer"
          >
            <span
              className={`text-[9px] font-mono transition-opacity duration-300 ${
                currentSlide === 0 ? "opacity-100 text-[var(--accent)]" : "opacity-0 group-hover:opacity-60 text-white"
              }`}
            >
              01
            </span>
            <span
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border ${
                currentSlide === 0
                  ? "bg-[var(--accent)] border-[var(--accent)] scale-125 shadow-[0_0_10px_rgba(0,255,136,0.6)]"
                  : "bg-white/10 border-white/20 hover:border-white/50"
              }`}
            />
          </button>

          <div className="w-px h-6 bg-white/10" />

          <button
            onClick={() => goToSlide(1, 1)}
            aria-label="Slide 2"
            className="group flex items-center gap-2 cursor-pointer"
          >
            <span
              className={`text-[9px] font-mono transition-opacity duration-300 ${
                currentSlide === 1 ? "opacity-100 text-[var(--accent)]" : "opacity-0 group-hover:opacity-60 text-white"
              }`}
            >
              02
            </span>
            <span
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 border ${
                currentSlide === 1
                  ? "bg-[var(--accent)] border-[var(--accent)] scale-125 shadow-[0_0_10px_rgba(0,255,136,0.6)]"
                  : "bg-white/10 border-white/20 hover:border-white/50"
              }`}
            />
          </button>
        </div>

        {/* Bottom prompt */}
        <div
          onClick={() => {
            if (currentSlide === 0) goToSlide(1, 1);
            else unlockHero("#work");
          }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30 cursor-pointer group"
        >
          <span className="text-[9px] font-mono tracking-[0.22em] text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors uppercase">
            {currentSlide === 0 ? "SCROLL OR CLICK TO ADVANCE [01 / 02] ↓" : "SCROLL TO ENTER FULL SHOWCASE [02 / 02] ↓"}
          </span>
          <div className="w-5 h-8 border border-white/15 rounded-full flex justify-center p-1 group-hover:border-[var(--accent)]/50 transition-colors">
            <div className="w-1.5 h-2 rounded-full bg-[var(--accent)] animate-bounce" />
          </div>
        </div>
      </div>

      {/* Spacer to keep document height correct for smooth scroll */}
      <div className="h-[100svh] w-full pointer-events-none" />
    </>
  );
}
