"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { process } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

const stepColors = [
  "rgba(0,255,136,1)",
  "rgba(99,102,241,1)",
  "rgba(59,130,246,1)",
  "rgba(245,158,11,1)",
  "rgba(20,184,166,1)",
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-30 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 40% at 50% 60%, rgba(0,255,136,0.03) 0%, transparent 70%)" }}
      />

      <div className="container-main">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="mb-16 text-center"
        >
          <div className="section-label justify-center mb-5">
            <span className="w-5 h-px bg-[var(--accent)] flex-shrink-0" />
            Methodology
          </div>
          <h2
            className="font-display font-black tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            From Idea to Shipped
          </h2>
          <p className="text-[var(--text-secondary)] text-[15px] max-w-md mx-auto leading-relaxed">
            A repeatable, deliberate process — from first conversation to production.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden md:block absolute top-[26px] left-[12%] right-[12%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, var(--border-subtle) 10%, var(--border-subtle) 90%, transparent)",
            }}
          />

          <div className="grid md:grid-cols-5 gap-6 md:gap-3">
            {process.map((step, i) => {
              const color = stepColors[i] ?? stepColors[0];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 32 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease }}
                  className="group flex flex-col items-center text-center relative"
                >
                  {/* Number bubble */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                    className="relative w-[52px] h-[52px] flex items-center justify-center mb-5 rounded-full border z-10 bg-[var(--bg-primary)] transition-all duration-300 group-hover:shadow-[0_0_24px_rgba(0,0,0,0.3)]"
                    style={{
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {/* Active ring on hover */}
                    <span
                      className="absolute inset-0 rounded-full border opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ borderColor: color }}
                    />
                    <span
                      className="font-mono font-bold text-[13px] transition-colors duration-300 text-[var(--text-muted)] group-hover:text-white"
                    >
                      {step.step}
                    </span>
                  </motion.div>

                  {/* Small accent dot above step */}
                  <div
                    className="w-1.5 h-1.5 rounded-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: color }}
                  />

                  <h3
                    className="font-display font-black text-[11px] tracking-[0.18em] mb-2 transition-colors duration-300 text-[var(--text-secondary)] group-hover:text-white"
                  >
                    {step.title}
                  </h3>
                  <p className="text-[12px] text-[var(--text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
