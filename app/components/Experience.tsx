"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/app/data/portfolio";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="experience" className="section-pad relative">
      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase">Career</span>
          </div>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] text-white tracking-tight">
            Experience
          </h2>
        </motion.div>

        {/* Timeline constrained to readable width */}
        <div className="max-w-3xl relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              className="h-full origin-top"
              style={{ background: "linear-gradient(180deg, var(--accent) 0%, var(--border-subtle) 80%)" }}
            />
          </div>

          <div className="flex flex-col gap-0">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -32 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.18, duration: 0.65, ease: "easeOut" }}
                className="pl-14 pb-10 relative group last:pb-0"
              >
                {/* Dot */}
                <div className="absolute left-[11px] top-0">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.18, type: "spring", stiffness: 280 }}
                    className={`w-[18px] h-[18px] rounded-full border-2 relative ${
                      exp.current
                        ? "bg-[var(--accent)] border-[var(--accent)]"
                        : "bg-[var(--bg-primary)] border-[var(--text-muted)]"
                    }`}
                  >
                    {exp.current && (
                      <motion.div
                        animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </motion.div>
                </div>

                {/* Card */}
                <div
                  className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-all duration-300 group-hover:border-[rgba(255,255,255,0.1)]"
                  style={{ borderRadius: "2px" }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <div className="flex items-center gap-2.5 mb-1">
                        <span className="text-[9px] font-mono tracking-widest text-[var(--text-muted)]">{exp.id}</span>
                        {exp.current && (
                          <span className="text-[8px] font-mono tracking-widest text-[var(--accent)] border border-[rgba(0,255,136,0.3)] px-2 py-0.5">
                            CURRENT
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-black text-xl text-white">{exp.company}</h3>
                      <p className="text-[var(--accent)] text-sm font-medium tracking-wide mt-0.5">{exp.role}</p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">{exp.period}</span>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{exp.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono text-[var(--text-secondary)] border border-[var(--border-subtle)] px-2.5 py-1 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
