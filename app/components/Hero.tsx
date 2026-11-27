"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Mail, ChevronDown } from "lucide-react";
import { personalInfo } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

/* Floating code snippet orbiting the hero with Cassie Evans lag */
function CodeOrbit({
  delay = 0,
  top,
  left,
  right,
  code,
  speed = "1.2",
  lag = "0.25",
}: {
  delay?: number;
  top?: string;
  left?: string;
  right?: string;
  code: string;
  speed?: string;
  lag?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      data-speed={speed}
      data-lag={lag}
      className="absolute font-mono text-[10px] text-white/30 bg-white/[0.03] border border-white/[0.06] px-3 py-1.5 rounded-md select-none z-20 hidden lg:block"
      style={{ top, left, right }}
    >
      {code}
    </motion.div>
  );
}

export default function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const portalImgRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const indicatorY = useTransform(scrollY, [0, 200], [0, 16]);
  const indicatorOpacity = useTransform(scrollY, [0, 250], [1, 0]);

  const headlineText = "I build digital products, not just projects.";

  // Exact GSAP ScrollTrigger 3D Porthole Zoom (YzbPYMx)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const wrapper = wrapperRef.current;
    const heroSection = heroSectionRef.current;
    const portalImg = portalImgRef.current;
    const imageContainer = imageContainerRef.current;
    const heroContent = heroContentRef.current;

    if (!wrapper || !portalImg || !heroSection) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "+=150%",
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1. Zoom the porthole image in 1:1 lockstep with scroll (ease: "none" prevents outside/inside desync)
      tl.to(
        portalImg,
        {
          scale: 5.5,
          transformOrigin: "50% 48.2%",
          ease: "none",
          duration: 1,
        },
        0
      );

      // 2. Zoom hero section background in sync
      tl.to(
        heroSection,
        {
          scale: 1.12,
          transformOrigin: "center center",
          ease: "none",
          duration: 1,
        },
        0
      );

      // 3. Hero content scales in lockstep with the window zoom (zero lag/gap)
      if (heroContent) {
        tl.fromTo(
          heroContent,
          { scale: 0.65 },
          { scale: 1, transformOrigin: "center center", ease: "none", duration: 1 },
          0
        );
      }

      // 4. Fade out the portal foreground overlay smoothly near the end of the zoom
      if (imageContainer) {
        tl.to(
          imageContainer,
          { autoAlpha: 0, ease: "none", duration: 0.25 },
          0.75
        );
      }
    }, wrapper);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      id="hero"
      className="wrapper relative w-full h-[100svh] min-h-[680px] overflow-hidden select-none bg-[#050505]"
    >
      {/* Underlying Hero Section (Zoro Video & Full Content) */}
      <div className="content relative w-full h-full overflow-hidden z-1">
        <section
          ref={heroSectionRef}
          className="section hero relative w-full h-full flex items-center justify-center pt-20"
        >
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
            src="/assets/hero viddeo/anime one.mp4"
          />

          {/* Layered dark overlays for contrast & depth */}
          <div className="absolute inset-0 bg-[#050505]/75 z-1" />
          <div
            className="absolute inset-0 z-1"
            style={{
              background:
                "linear-gradient(to bottom, rgba(5,5,5,0.6) 0%, transparent 40%, transparent 60%, #050505 100%)",
            }}
          />
          <div
            className="absolute inset-0 z-1"
            style={{
              background:
                "radial-gradient(circle at center, transparent 10%, rgba(5,5,5,0.85) 90%)",
            }}
          />

          {/* Ambient background glow matching the cosmic green theme */}
          <div
            className="absolute inset-x-0 top-0 h-[60%] pointer-events-none z-2"
            style={{
              background:
                "radial-gradient(ellipse 70% 50% at 50% 10%, rgba(0,255,136,0.14) 0%, transparent 70%)",
            }}
          />

          {/* Main Hero Content (Visible through the porthole window from scroll 0, scales to full size on zoom) */}
          <div
            ref={heroContentRef}
            className="w-full container-main pt-8 pb-8 md:pt-16 md:pb-20 lg:pt-28 lg:pb-28 relative z-10 flex flex-col items-center justify-center text-center"
          >
            {/* Floating code labels orbiting hero content */}
            <CodeOrbit top="15%" left="5%" code="React · Next.js" delay={1.2} />
            <CodeOrbit top="22%" right="5%" code="TypeScript" delay={1.4} />
            <CodeOrbit top="65%" left="4%" code="React Native · Expo" delay={1.6} />
            <CodeOrbit top="72%" right="6%" code="AWS · Node.js" delay={1.8} />
            <div className="max-w-4xl mx-auto flex flex-col items-center">
              {/* Status badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease }}
                className="mb-6 z-20"
              >
                <span className="inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.18em] text-[var(--text-secondary)] border border-[var(--border-subtle)] px-4 py-2.5 bg-black/50 backdrop-blur-md rounded-full">
                  <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent)] animate-glow-pulse" />
                  {personalInfo.status}
                </span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 25, filter: "blur(12px)" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  textShadow: [
                    "0 0 15px rgba(0, 255, 136, 0.2)",
                    "0 0 35px rgba(0, 255, 136, 0.5)",
                    "0 0 15px rgba(0, 255, 136, 0.2)",
                  ],
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.25,
                  ease,
                  textShadow: { repeat: Infinity, duration: 4, ease: "easeInOut" },
                }}
                className="font-display font-black tracking-wider uppercase text-white mb-5 z-20"
                style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: "1.1" }}
              >
                <span className="text-gradient">{personalInfo.name}</span>
              </motion.h1>

              {/* Headline */}
              <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mb-8 max-w-3xl z-20">
                {headlineText.split(" ").map((word, idx) => {
                  const isAccent = ["digital", "products,", "projects."].includes(
                    word.toLowerCase()
                  );
                  return (
                    <div key={idx} className="overflow-visible py-1">
                      <motion.span
                        initial={{ opacity: 0, y: 20, filter: "blur(10px)", scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.45 + idx * 0.08,
                          ease,
                        }}
                        className={`inline-block font-display font-bold leading-tight tracking-tight ${
                          isAccent
                            ? "text-gradient drop-shadow-[0_0_15px_rgba(0,255,136,0.35)]"
                            : "text-white/95"
                        }`}
                        style={{ fontSize: "clamp(1.6rem, 4.5vw, 3.2rem)" }}
                      >
                        {word}
                      </motion.span>
                    </div>
                  );
                })}
              </div>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.1, ease }}
                className="text-white/60 text-[16px] md:text-[20px] leading-[1.8] max-w-[680px] mb-10 z-20"
              >
                {personalInfo.subheadline}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.25, ease }}
                className="flex flex-wrap gap-4 justify-center mb-14 z-20"
              >
                <button
                  onClick={() => {
                    if (window.__lenis) {
                      window.__lenis.scrollTo("#work", { duration: 1.2 });
                    } else {
                      document
                        .querySelector("#work")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="btn-primary group gap-2 px-8 py-[15px] text-[11px] rounded-md font-bold"
                >
                  View My Work
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform duration-200"
                  />
                </button>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="btn-ghost group gap-2 px-8 py-[15px] text-[11px] bg-black/40 backdrop-blur-sm border border-white/10 hover:border-[var(--accent)] rounded-md"
                >
                  <Mail size={14} />
                  Let's Connect
                </a>
              </motion.div>

              {/* Core Stack */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.4, ease }}
                className="max-w-xl z-20"
              >
                <p className="text-[10px] font-mono tracking-[0.28em] text-[var(--text-secondary)] uppercase mb-4">
                  Core Stack
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {personalInfo.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="tech-pill px-4 py-2 bg-black/40 border border-white/5 hover:border-[rgba(0,255,136,0.3)] hover:text-[var(--accent)] transition-all duration-200 rounded-md backdrop-blur-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            style={{ opacity: indicatorOpacity, y: indicatorY }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 cursor-pointer"
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo("#work", { duration: 1.2 });
              } else {
                document
                  .querySelector("#work")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            <span className="text-[9px] font-mono tracking-[0.22em] text-[var(--text-muted)] uppercase">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <ChevronDown size={16} className="text-[var(--text-muted)]" />
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* Porthole Frame Foreground */}
      <div
        ref={imageContainerRef}
        className="image-container absolute inset-0 w-full h-full z-20 pointer-events-none overflow-hidden isolate"
      >
        {/* Zooming Layer (Holds portal window + typography) */}
        <div
          ref={portalImgRef}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Pristine unblemished circular porthole window */}
          <img
            src="/assets/portal-window.webp?v=7"
            alt="Portal Aperture"
            className="w-full h-full object-cover object-center pointer-events-none min-w-full min-h-full"
          />

          {/* Left / Top Editorial Heading: Beyond */}
          <div className="absolute top-[10%] left-1/2 -translate-x-1/2 md:top-[45%] md:left-[7%] lg:left-[9%] md:translate-x-0 md:-translate-y-1/2 flex flex-col items-center md:items-start select-none pointer-events-none z-10">
            <span
              className="font-editorial font-black uppercase tracking-[-0.03em] text-white leading-none drop-shadow-[0_4px_35px_rgba(0,0,0,0.95)]"
              style={{ fontSize: "clamp(2.2rem, 5.8vw, 5.8rem)" }}
            >
              Beyond
            </span>
          </div>

          {/* Right / Bottom Editorial Heading: The Ordinary */}
          <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 md:bottom-auto md:left-auto md:right-[7%] lg:right-[9%] md:top-[54%] md:translate-x-0 md:-translate-y-1/2 flex flex-col items-center md:items-start select-none pointer-events-none z-10">
            <span
              className="font-editorial italic font-normal text-white/80 tracking-wide leading-none mb-1 drop-shadow-[0_2px_15px_rgba(0,0,0,0.95)]"
              style={{ fontSize: "clamp(1.1rem, 2.6vw, 2.2rem)" }}
            >
              The
            </span>
            <span
              className="font-editorial font-black uppercase tracking-[-0.03em] text-white leading-none drop-shadow-[0_4px_35px_rgba(0,0,0,0.95)]"
              style={{ fontSize: "clamp(2.2rem, 5.8vw, 5.8rem)" }}
            >
              Ordinary
            </span>
          </div>
        </div>

        {/* Cosmic Emerald Backlight & Portal Bloom matching Zoro theme */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 48.2%, rgba(0,255,136,0.22) 0%, rgba(0,255,136,0.08) 22%, transparent 32%)",
          }}
        />
      </div>
    </div>
  );
}
