"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mail, ChevronDown } from "lucide-react";
import { personalInfo } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

/* Floating code snippet orbiting the hero */
function CodeOrbit({ delay = 0, top, left, right, code }: {
  delay?: number; top?: string; left?: string; right?: string; code: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { delay, duration: 0.6 },
        y: { delay, duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      className="absolute font-mono text-[10px] text-white/30 bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm px-3 py-1.5 rounded-md select-none z-20 hidden lg:block"
      style={{ top, left, right }}
    >
      {code}
    </motion.div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const indicatorY = useTransform(scrollY, [0, 200], [0, 16]);
  const indicatorOpacity = useTransform(scrollY, [0, 250], [1, 0]);

  const headlineText = "I build digital products, not just projects.";

  return (
    <section
      id="hero"
      className="relative flex items-center justify-center overflow-hidden min-h-screen pt-20"
      style={{ minHeight: "100svh" }}
    >
      {/* Loop background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
        src="/assets/hero viddeo/anime one.mp4"
      />

      {/* Layered dark overlays for contrast & cinematic depth */}
      <div className="absolute inset-0 bg-[#050505]/75 z-1" />
      <div 
        className="absolute inset-0 z-1"
        style={{
          background: "linear-gradient(to bottom, rgba(5,5,5,0.6) 0%, transparent 40%, transparent 60%, #050505 100%)"
        }}
      />
      <div 
        className="absolute inset-0 z-1"
        style={{
          background: "radial-gradient(circle at center, transparent 10%, rgba(5,5,5,0.85) 90%)"
        }}
      />

      {/* Ambient background glow matching the cosmic green/cyan theme */}
      <div
        className="absolute inset-x-0 top-0 h-[60%] pointer-events-none z-2"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 10%, rgba(0,255,136,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Floating code labels (repositioned to flank the centered layout) */}
      <CodeOrbit top="15%" left="5%" code="React · Next.js" delay={1.2} />
      <CodeOrbit top="22%" right="5%" code="TypeScript" delay={1.4} />
      <CodeOrbit top="65%" left="4%" code="React Native · Expo" delay={1.6} />
      <CodeOrbit top="72%" right="6%" code="AWS · Node.js" delay={1.8} />

      <div className="w-full container-main pt-16 pb-20 lg:pt-28 lg:pb-28 relative z-10 flex flex-col items-center justify-center text-center">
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

          {/* Name - Big with cosmic glow animation */}
          <motion.h1
            initial={{ opacity: 0, y: 25, filter: "blur(12px)" }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              filter: "blur(0px)",
              textShadow: [
                "0 0 15px rgba(0, 255, 136, 0.2)",
                "0 0 35px rgba(0, 255, 136, 0.5)",
                "0 0 15px rgba(0, 255, 136, 0.2)"
              ]
            }}
            transition={{
              duration: 0.8,
              delay: 0.25,
              ease,
              textShadow: { repeat: Infinity, duration: 4, ease: "easeInOut" }
            }}
            className="font-display font-black tracking-wider uppercase text-white mb-5 z-20"
            style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)", lineHeight: "1.1" }}
          >
            <span className="text-gradient">{personalInfo.name}</span>
          </motion.h1>

          {/* Headline - Word-by-word cosmic blur reveal */}
          <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 mb-8 max-w-3xl z-20">
            {headlineText.split(" ").map((word, idx) => {
              const isAccent = ["digital", "products,", "projects."].includes(word.toLowerCase());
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

          {/* Sub headline */}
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
              onClick={() =>
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })
              }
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
        onClick={() =>
          document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })
        }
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
  );
}
