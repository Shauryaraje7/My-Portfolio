"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Process from "./components/Process";
import About from "./components/About";
import Lab from "./components/Lab";
import Building from "./components/Building";
import Contact from "./components/Contact";

function PageLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const intervals = [
      setTimeout(() => setProgress(30), 100),
      setTimeout(() => setProgress(60), 300),
      setTimeout(() => setProgress(85), 600),
      setTimeout(() => setProgress(100), 900),
      setTimeout(() => onComplete(), 1200),
    ];
    return () => intervals.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{ background: "var(--bg-primary)" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="font-display font-black text-2xl tracking-widest text-white uppercase">
          Shauryaraje
        </div>
        <div className="w-48 h-px bg-[var(--border-subtle)] relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0"
            style={{ background: "var(--accent)", width: `${progress}%` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-widest text-[var(--text-muted)]">
          {progress}%
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <PageLoader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <>
          {/* Cursor glow - desktop only */}
          <div className="hidden md:block">
            <CursorGlow />
          </div>

          <main className="min-h-screen bg-[var(--bg-primary)] relative">
            {/* Global ambient top glow */}
            <div
              className="fixed top-0 left-0 right-0 h-px pointer-events-none z-50"
              style={{ background: "linear-gradient(90deg, transparent, rgba(0,255,136,0.3), transparent)" }}
            />

            <Navbar />

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <Hero />

              {/* Section divider */}
              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <SelectedWork />

              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <Skills />

              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <Experience />

              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <Process />

              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <About />

              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <Lab />

              <div className="h-px container-main">
                <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle), transparent)" }} />
              </div>

              <Building />

              <Contact />
            </motion.div>
          </main>
        </>
      )}
    </>
  );
}
