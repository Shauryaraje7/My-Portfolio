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

/* Central visual: abstract layered UI composition */
function HeroArt() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.35, ease }}
      className="relative w-full max-w-[560px] mx-auto select-none"
      style={{ aspectRatio: "4/3" }}
    >
      {/* Ambient glow behind composition */}
      <div
        className="absolute inset-0 pointer-events-none rounded-3xl"
        style={{
          background:
            "radial-gradient(circle at 55% 45%, rgba(0,255,136,0.1) 0%, transparent 65%)",
        }}
      />

      {/* ── Main browser window ── */}
      <div className="absolute inset-[8%] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#08090a] shadow-[0_40px_80px_rgba(0,0,0,0.7)]">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 px-4 py-3 bg-[#0c0d0f] border-b border-white/[0.05]">
          <div className="flex gap-1.5">
            {["#ff5f57","#febc2e","#28c840"].map((c) => (
              <div key={c} className="w-[10px] h-[10px] rounded-full" style={{ background: c }} />
            ))}
          </div>
          <div className="flex-1 max-w-[180px] h-5 rounded bg-white/[0.04] border border-white/[0.04] flex items-center px-2.5">
            <span className="font-mono text-[8px] text-white/25 truncate">carelixy.com · secure</span>
          </div>
        </div>

        {/* App layout inside */}
        <div className="flex h-[calc(100%-40px)]">
          {/* Sidebar */}
          <div className="w-[22%] border-r border-white/[0.04] bg-white/[0.01] p-3 flex flex-col gap-2">
            <div className="w-7 h-7 rounded-lg bg-[rgba(0,255,136,0.12)] border border-[rgba(0,255,136,0.2)] mb-1" />
            {[1,0.6,0.8,0.5].map((o,i) => (
              <div key={i} className="h-1.5 rounded-full bg-white/10" style={{ opacity: o, width: i === 0 ? "85%" : i === 1 ? "60%" : i === 2 ? "75%" : "50%" }} />
            ))}
          </div>

          {/* Main content */}
          <div className="flex-1 p-5 space-y-4">
            {/* Top row */}
            <div className="flex items-center justify-between">
              <div className="h-2.5 w-28 rounded bg-white/10" />
              <div className="w-7 h-7 rounded-full bg-white/[0.05] border border-white/[0.06]" />
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { w: "55%", v: "1,284" },
                { w: "40%", v: "98.2%" },
                { w: "48%", v: "47ms" },
              ].map(({ w, v }, i) => (
                <div key={i} className="rounded-lg bg-white/[0.03] border border-white/[0.04] p-2.5 flex flex-col gap-1.5">
                  <div className="h-1.5 rounded bg-white/10" style={{ width: w }} />
                  <div className="h-3 w-3/4 rounded bg-white/20" />
                  <div className="font-mono text-[8px] text-[var(--accent)] font-bold">{v}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="h-24 rounded-lg bg-white/[0.02] border border-white/[0.04] p-3 relative overflow-hidden">
              <div className="h-1.5 w-16 rounded bg-white/10 mb-3" />
              <svg className="absolute bottom-0 left-0 w-full h-[65%]" preserveAspectRatio="none" viewBox="0 0 100 50">
                <defs>
                  <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00ff88" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#00ff88" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,50 L0,28 Q12,18 25,22 T50,12 T75,16 T100,6 L100,50 Z" fill="url(#cg)" />
                <path d="M0,28 Q12,18 25,22 T50,12 T75,16 T100,6" fill="none" stroke="#00ff88" strokeWidth="1.5" strokeOpacity="0.7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* ── Code snippet card (bottom-left) ── */}
      <motion.div
        initial={{ opacity: 0, x: -20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease }}
        className="absolute -bottom-4 -left-6 w-52 rounded-xl border border-white/[0.08] bg-[#04050a]/95 backdrop-blur-md overflow-hidden shadow-[0_24px_48px_rgba(0,0,0,0.9)] z-30"
      >
        <div className="flex items-center gap-2 px-3 py-2 border-b border-white/[0.05] bg-[#08090e]">
          <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
          <span className="font-mono text-[8px] text-white/40">api.ts — live</span>
        </div>
        <div className="p-3 font-mono text-[9px] leading-[1.7]">
          <div><span className="text-[#f43f5e]">const</span> <span className="text-[#fbbf24]">response</span> = <span className="text-[#f43f5e]">await</span></div>
          <div className="pl-3"><span className="text-[#6366f1]">api</span>.<span className="text-[#34d399]">analyze</span>(<span className="text-white/50">doc</span>)</div>
          <div><span className="text-white/30">// ✓ AI complete</span></div>
        </div>
      </motion.div>

      {/* ── Mobile phone (right) ── */}
      <motion.div
        initial={{ opacity: 0, x: 20, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.75, ease }}
        className="absolute -bottom-2 -right-4 w-[76px] rounded-[18px] border-[3px] border-[#1c1c1e] bg-black overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.9)] z-30"
        style={{ aspectRatio: "9/19" }}
      >
        <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1/3 h-[6px] bg-[#1c1c1e] rounded-full z-10" />
        <div className="h-full w-full bg-[#0c0c0e] flex flex-col pt-5 px-1.5 pb-1.5 gap-1.5">
          <div className="h-1.5 w-1/2 bg-white/20 rounded-full" />
          <div className="flex-1 rounded-md bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-[var(--accent)]/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            </div>
          </div>
          <div className="space-y-1">
            {[1,1,0.6].map((o,i) => <div key={i} className="h-[10px] rounded bg-white/[0.04]" style={{ opacity: o, width: i === 2 ? "60%" : "100%" }} />)}
          </div>
          <div className="h-0.5 rounded-full bg-white/20 w-1/3 mx-auto mt-0.5" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const indicatorY = useTransform(scrollY, [0, 200], [0, 16]);
  const indicatorOpacity = useTransform(scrollY, [0, 250], [1, 0]);

  return (
    <section
      id="hero"
      className="relative flex items-center overflow-hidden grid-bg"
      style={{ minHeight: "100svh", paddingTop: "68px" }}
    >
      {/* Top ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% -10%, rgba(0,255,136,0.07) 0%, transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[var(--bg-primary)] to-transparent pointer-events-none z-10" />

      {/* Floating code labels */}
      <CodeOrbit top="18%" left="8%" code="React · Next.js" delay={0.8} />
      <CodeOrbit top="22%" right="7%" code="TypeScript" delay={1.0} />
      <CodeOrbit top="62%" left="5%" code="Node.js · FastAPI" delay={1.2} />
      <CodeOrbit top="68%" right="9%" code="AWS · Docker" delay={1.4} />

      <div className="w-full container-main pt-16 pb-20 lg:pt-20 lg:pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── LEFT: Copy ── */}
          <div className="flex flex-col">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-3 text-[11px] font-mono tracking-[0.18em] text-[var(--text-secondary)] border border-[var(--border-subtle)] px-4 py-2.5 bg-[var(--accent-glow-subtle)] rounded-full">
                <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent)] animate-glow-pulse" />
                {personalInfo.status}
              </span>
            </motion.div>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease }}
              className="font-display font-semibold text-[13px] tracking-[0.28em] text-[var(--accent)] uppercase mb-5"
            >
              {personalInfo.name}
            </motion.p>

            {/* Headline */}
            <div className="mb-7 overflow-hidden">
              {"I BUILD DIGITAL\nPRODUCTS,\nNOT JUST\nPROJECTS."
                .split("\n")
                .map((line, lineIdx) => (
                  <div key={lineIdx} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{
                        duration: 0.75,
                        delay: 0.32 + lineIdx * 0.09,
                        ease,
                      }}
                      className="font-display font-black leading-[1.0] tracking-tight text-white"
                      style={{ fontSize: "clamp(3rem, 5.5vw, 6.5rem)" }}
                    >
                      {lineIdx === 1 ? (
                        <span className="text-gradient-white">{line}</span>
                      ) : (
                        line
                      )}
                    </motion.div>
                  </div>
                ))}
            </div>

            {/* Sub headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.68, ease }}
              className="text-[var(--text-secondary)] text-[16px] md:text-[18px] leading-[1.7] max-w-[500px] mb-10"
            >
              {personalInfo.subheadline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.78, ease }}
              className="flex flex-wrap gap-3 mb-12"
            >
              <button
                onClick={() =>
                  document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-primary group gap-2 px-7 py-[14px] text-[11px]"
              >
                View My Work
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform duration-200"
                />
              </button>
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-ghost group gap-2 px-7 py-[14px] text-[11px]"
              >
                <Mail size={14} />
                Let's Connect
              </a>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.88, ease }}
            >
              <p className="text-[9px] font-mono tracking-[0.28em] text-[var(--text-muted)] uppercase mb-3">
                Core Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {personalInfo.techStack.map((tech) => (
                  <span key={tech} className="tech-pill">{tech}</span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Art ── */}
          <div className="flex items-center justify-center w-full mt-12 lg:mt-0">
            <HeroArt />
          </div>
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
