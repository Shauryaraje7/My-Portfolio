"use client";

import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { ArrowRight, Mail, ChevronDown, Code2, Terminal, Layers } from "lucide-react";
import { personalInfo } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

// Layered Developer/Product Composition
function HeroVisual() {
  return (
    <div className="relative w-full max-w-[650px] mx-auto select-none aspect-square md:aspect-[4/3] flex items-center justify-center">
      
      {/* Subtle ambient backdrop glow */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[3rem]"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,255,136,0.08) 0%, transparent 60%)",
        }}
      />

      {/* Floating Tech Labels */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-[8%] left-[8%] text-[10px] font-mono text-[var(--text-muted)] bg-[rgba(255,255,255,0.02)] border border-white/5 px-2.5 py-1 rounded-md backdrop-blur-sm z-10"
      >
        React
      </motion.div>
      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute top-[12%] right-[10%] text-[10px] font-mono text-[var(--text-muted)] bg-[rgba(255,255,255,0.02)] border border-white/5 px-2.5 py-1 rounded-md backdrop-blur-sm z-10"
      >
        Next.js
      </motion.div>
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[28%] left-[2%] text-[10px] font-mono text-[var(--text-muted)] bg-[rgba(255,255,255,0.02)] border border-white/5 px-2.5 py-1 rounded-md backdrop-blur-sm z-30"
      >
        TypeScript
      </motion.div>
      <motion.div
        animate={{ y: [4, -4, 4] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-[20%] right-[30%] text-[10px] font-mono text-[var(--text-muted)] bg-[rgba(255,255,255,0.02)] border border-white/5 px-2.5 py-1 rounded-md backdrop-blur-sm z-30"
      >
        AWS
      </motion.div>

      {/* 1. MAIN BROWSER / PRODUCT WINDOW */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="absolute w-[82%] h-[72%] top-[8%] left-[9%] rounded-xl border border-[var(--border-subtle)] bg-[#09090b] overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
      >
        {/* Browser Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)] bg-[#0c0c0e]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          {/* URL Bar */}
          <div className="flex-1 max-w-[200px] h-6 rounded bg-[rgba(255,255,255,0.03)] border border-white/5 flex items-center px-3">
            <span className="text-[9px] font-mono text-white/30 truncate">application.production</span>
          </div>
        </div>

        {/* Product UI Layout */}
        <div className="flex h-[calc(100%-48px)]">
          {/* Sidebar */}
          <div className="w-[20%] min-w-[60px] border-r border-white/5 p-3 space-y-3 flex flex-col items-center sm:items-start bg-[rgba(255,255,255,0.01)]">
            <div className="w-6 h-6 rounded bg-white/10 mb-2" />
            <div className="w-full h-2 rounded bg-white/5 hidden sm:block" />
            <div className="w-3/4 h-2 rounded bg-white/5 hidden sm:block" />
            <div className="w-full h-2 rounded bg-[var(--accent)] hidden sm:block opacity-50" />
            <div className="w-1/2 h-2 rounded bg-white/5 hidden sm:block" />
          </div>
          {/* Main Content */}
          <div className="flex-1 p-4 md:p-6 space-y-4 overflow-hidden">
            {/* Top Header Mock */}
            <div className="flex justify-between items-center mb-4">
               <div className="w-1/4 h-3 rounded bg-white/10" />
               <div className="w-8 h-8 rounded-full bg-white/5" />
            </div>
            {/* Top Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 rounded-lg bg-[rgba(255,255,255,0.02)] border border-white/5 p-3 flex flex-col justify-between">
                  <div className="w-1/2 h-2 rounded bg-white/10" />
                  <div className="w-3/4 h-3 rounded bg-white/20" />
                </div>
              ))}
            </div>
            {/* Chart Area */}
            <div className="h-28 rounded-lg bg-[rgba(255,255,255,0.01)] border border-white/5 p-4 relative overflow-hidden">
              <div className="w-1/3 h-2 rounded bg-white/10 mb-4" />
              {/* Fake Chart Lines */}
              <svg className="absolute bottom-0 left-0 w-full h-[70%] text-[var(--accent)] opacity-20" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,100 L0,50 Q25,30 50,60 T100,20 L100,100 Z" fill="currentColor" />
              </svg>
              <svg className="absolute bottom-0 left-0 w-full h-[70%] text-[#38bdf8] opacity-10" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,100 L0,80 Q25,60 50,70 T100,40 L100,100 Z" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. SMALL CODE WINDOW */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease }}
        className="absolute w-[55%] sm:w-[45%] top-[55%] left-0 sm:-left-[5%] rounded-xl border border-[var(--border-subtle)] bg-[#040405]/95 backdrop-blur-md overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.8)] z-20"
      >
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/5 bg-[#09090b]">
          <Code2 size={10} className="text-[var(--accent)]" />
          <span className="text-[9px] font-mono text-white/50">build.ts</span>
        </div>
        <div className="p-4 font-mono text-[10px] md:text-[11px] leading-relaxed overflow-x-auto">
          <div className="text-white/40">
            <span className="text-[#f43f5e]">const</span> <span className="text-[#fbbf24]">product</span> = <span className="text-[#f43f5e]">await</span> <span className="text-[#6366f1]">build</span>(&#123;
          </div>
          <div className="pl-4 text-white/60">
            <span className="text-[#38bdf8]">stack</span>: [<span className="text-[#a3e635]">'React'</span>, <span className="text-[#a3e635]">'Next.js'</span>],
          </div>
          <div className="pl-4 text-white/60">
            <span className="text-[#38bdf8]">target</span>: <span className="text-[#a3e635]">'web'</span>
          </div>
          <div className="text-white/40">&#125;);</div>
        </div>
      </motion.div>

      {/* 3. SMALL MOBILE PHONE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease }}
        className="absolute w-[22%] sm:w-[18%] min-w-[90px] right-[5%] sm:right-[2%] bottom-[10%] rounded-[1.25rem] border-4 border-[#1a1a1c] bg-[#000] overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.9)] z-30 aspect-[1/2.1]"
      >
        {/* Dynamic Island / Notch */}
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1/3 h-3 bg-[#1a1a1c] rounded-full z-10" />
        
        {/* Mobile UI */}
        <div className="h-full w-full bg-[#0c0c0e] flex flex-col pt-6">
          {/* Content */}
          <div className="px-2 flex-1 space-y-2">
            <div className="w-1/2 h-2 rounded bg-white/20 mb-3 ml-1" />
            <div className="w-full aspect-[4/3] rounded-md bg-[rgba(255,255,255,0.03)] border border-white/5 flex items-center justify-center relative overflow-hidden">
                <div className="w-6 h-6 rounded-full bg-[rgba(0,255,136,0.1)] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                </div>
            </div>
            <div className="space-y-1.5 mt-2">
              <div className="h-6 rounded bg-[rgba(255,255,255,0.02)] w-full" />
              <div className="h-6 rounded bg-[rgba(255,255,255,0.02)] w-full" />
              <div className="h-6 rounded bg-[rgba(255,255,255,0.02)] w-full" />
            </div>
          </div>
          {/* Bottom Bar */}
          <div className="h-6 border-t border-white/5 flex items-center justify-center">
            <div className="w-1/3 h-1 rounded-full bg-white/20" />
          </div>
        </div>
      </motion.div>

    </div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const indicatorOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const headlineWords = personalInfo.headline.split(" ");

  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden grid-bg"
      style={{ minHeight: "calc(100vh - 80px)" }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% 0%, rgba(0,255,136,0.06) 0%, transparent 60%)",
        }}
      />
      {/* Top fade */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[var(--bg-primary)] to-transparent pointer-events-none z-10" />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-20 pb-16 lg:pt-0 lg:pb-0 relative z-10">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-8 xl:gap-16 items-center">

          {/* LEFT — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants} className="mb-6 lg:mb-8">
              <span className="inline-flex items-center gap-3 text-xs md:text-sm font-mono tracking-widest text-[var(--text-secondary)] border border-[var(--border-subtle)] px-4 py-2.5 bg-[rgba(0,255,136,0.03)] rounded-md">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_rgba(0,255,136,0.8)]" />
                {personalInfo.status}
              </span>
            </motion.div>

            {/* Name */}
            <motion.div variants={itemVariants} className="mb-4">
              <p className="font-display font-black text-sm md:text-base tracking-[0.35em] text-[var(--accent)] uppercase">
                {personalInfo.name}
              </p>
            </motion.div>

            {/* Headline */}
            <div className="mb-6 lg:mb-8">
              <div className="flex flex-wrap gap-x-4 gap-y-2 lg:gap-y-3">
                {headlineWords.map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 32 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.06, duration: 0.6, ease }}
                    className={`font-display font-black text-[clamp(3.5rem,5.5vw,6.5rem)] leading-[1.05] tracking-tight ${
                      word === "DIGITAL" || word === "PRODUCTS,"
                        ? "text-gradient-white"
                        : "text-white"
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-[var(--text-secondary)] text-lg md:text-xl lg:text-[22px] leading-[1.6] max-w-[580px] mb-10"
            >
              {personalInfo.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12">
              <button
                onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary group flex items-center justify-center !h-[54px] md:!h-[60px] !px-8 text-sm md:text-base font-semibold"
              >
                View My Work
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1.5 transition-transform" />
              </button>
              <a 
                href={`mailto:${personalInfo.email}`} 
                className="btn-secondary group flex items-center justify-center gap-2 !h-[54px] md:!h-[60px] !px-8 text-sm md:text-base font-semibold"
              >
                <Mail size={18} />
                Let's Work Together
              </a>
            </motion.div>

            {/* Tech stack pills */}
            <motion.div variants={itemVariants} className="flex flex-col gap-4">
              <span className="text-xs font-mono tracking-[0.25em] text-[var(--text-muted)] uppercase">
                Core Stack
              </span>
              <div className="flex flex-wrap gap-3">
                {personalInfo.techStack.map((tech) => (
                  <span key={tech} className="tech-pill !px-4 !py-2 text-xs md:text-sm">{tech}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT — Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="flex items-center justify-center w-full mt-10 lg:mt-0"
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20"
        onClick={() => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-[10px] font-mono tracking-widest text-[var(--text-muted)] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-[var(--text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
