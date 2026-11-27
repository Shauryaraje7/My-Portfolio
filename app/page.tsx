"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Process from "./components/Process";
import About from "./components/About";
import Lab from "./components/Lab";
import Building from "./components/Building";
import Contact from "./components/Contact";

/* ── Page Loader ── */
function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setProgress(25),  80),
      setTimeout(() => setProgress(55),  280),
      setTimeout(() => setProgress(80),  520),
      setTimeout(() => setProgress(100), 800),
      setTimeout(() => onComplete(),     1050),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--bg-primary)]"
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        {/* Wordmark */}
        <div className="font-display font-black text-[13px] tracking-[0.35em] text-white uppercase select-none">
          Shauryaraje
        </div>

        {/* Progress bar */}
        <div className="relative w-40 h-px bg-[var(--border-subtle)] overflow-hidden rounded-full">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{ background: "var(--accent)" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />
        </div>

        <span className="font-mono text-[9px] tracking-[0.22em] text-[var(--text-muted)] tabular-nums">
          {progress}%
        </span>
      </motion.div>
    </motion.div>
  );
}

/* Thin section divider */
function Divider() {
  return (
    <div className="container-main">
      <div
        className="h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--border-subtle) 30%, var(--border-subtle) 70%, transparent)",
        }}
      />
    </div>
  );
}

/* ── Page ── */
export default function Home() {
  const [loading, setLoading] = useState(true);
  const finish = useCallback(() => {
    setLoading(false);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
  }, []);

  return (
    <SmoothScrollProvider>
      <AnimatePresence mode="wait">
        {loading && <PageLoader key="loader" onComplete={finish} />}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Cursor glow — desktop only */}
          <div className="hidden md:block">
            <CursorGlow />
          </div>

          <main className="min-h-screen bg-[var(--bg-primary)] relative">
            {/* Global top accent line */}
            <div
              className="fixed top-0 left-0 right-0 h-px pointer-events-none z-50"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(0,255,136,0.35), transparent)",
              }}
            />

            <Navbar />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Hero />
              <Divider />
              <SelectedWork />
              <Divider />
              <Skills />
              <Divider />
              <Experience />
              <Divider />
              <Process />
              <Divider />
              <About />
              <Divider />
              <Lab />
              <Divider />
              <Building />
              <Contact />
            </motion.div>
          </main>
        </>
      )}
    </SmoothScrollProvider>
  );
}
