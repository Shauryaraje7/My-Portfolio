"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="section-pad relative">
      <div className="container-main">

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="mb-16"
        >
          <div className="section-label mb-5">Career</div>
          <h2 className="font-display font-black tracking-tight text-white"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
            Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-2xl relative">

          {/* Vertical connector line */}
          <div className="absolute left-[1px] top-3 bottom-3 w-px">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.3, ease: "easeOut" }}
              className="h-full origin-top"
              style={{
                background:
                  "linear-gradient(180deg, var(--accent) 0%, rgba(0,255,136,0.1) 100%)",
              }}
            />
          </div>

          <div className="flex flex-col">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -28 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.65, ease }}
                className="pl-10 pb-8 relative last:pb-0 group"
              >
                {/* Timeline dot */}
                <div className="absolute left-[-7px] top-[3px]">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.2, type: "spring", stiffness: 300, damping: 20 }}
                    className={`relative w-[15px] h-[15px] rounded-full border-2 ${
                      exp.current
                        ? "bg-[var(--accent)] border-[var(--accent)]"
                        : "bg-[var(--bg-primary)] border-[var(--text-muted)]"
                    }`}
                  >
                    {exp.current && (
                      <motion.div
                        animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ repeat: Infinity, duration: 2.5 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      />
                    )}
                  </motion.div>
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] transition-all duration-300 group-hover:border-white/10" style={{ padding: "40px" }}>

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <div className="flex items-center gap-2.5 mb-2">
                        {exp.current && (
                          <span className="text-[8px] font-mono tracking-[0.18em] text-[var(--accent)] border border-[rgba(0,255,136,0.28)] px-2.5 py-[3px] rounded-full">
                            CURRENT
                          </span>
                        )}
                        <span className="text-[9px] font-mono text-[var(--text-muted)]">
                          {exp.id}
                        </span>
                      </div>
                      <h3 className="font-display font-black text-[20px] text-white leading-tight">
                        {exp.company}
                      </h3>
                      <p className="text-[13px] text-[var(--accent)] font-medium mt-1 tracking-wide">
                        {exp.role}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap shrink-0 mt-1">
                      {exp.period}
                    </span>
                  </div>

                  <p className="text-[13.5px] text-[var(--text-secondary)] leading-[1.75] mb-5">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="tech-pill text-[9px]"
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
