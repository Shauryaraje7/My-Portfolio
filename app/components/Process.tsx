"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { process } from "@/app/data/portfolio";

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-40 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,255,136,0.03) 0%, transparent 70%)" }}
      />

      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase">Methodology</span>
            <span className="h-px w-6 bg-[var(--accent)]" />
          </div>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] text-white tracking-tight">
            From Idea → Production
          </h2>
        </motion.div>

        {/* Steps as horizontal timeline */}
        <div className="relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-px" style={{ background: "linear-gradient(90deg, transparent, var(--border-subtle) 15%, var(--border-subtle) 85%, transparent)" }} />

          <div className="grid md:grid-cols-5 gap-6 md:gap-4">
            {process.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="group flex flex-col items-center text-center relative"
              >
                {/* Step circle */}
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.2 }}
                  className="w-14 h-14 flex items-center justify-center mb-4 border rounded-full z-10 transition-all duration-300 group-hover:border-[var(--accent)] group-hover:shadow-[0_0_20px_rgba(0,255,136,0.15)] bg-[var(--bg-primary)]"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <span className="font-mono font-bold text-sm text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-300">
                    {step.step}
                  </span>
                </motion.div>

                <h3 className="font-display font-black text-[11px] tracking-[0.15em] text-white mb-2 group-hover:text-[var(--accent)] transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-[12px] text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
