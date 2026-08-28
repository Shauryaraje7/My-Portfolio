"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, Layers, FlaskConical } from "lucide-react";
import { labProjects } from "@/app/data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Layers,
  FlaskConical,
};

export default function Lab() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="lab" className="section-pad relative overflow-hidden">
      <div className="container-main">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase">
              Experiments & R&D
            </span>
          </div>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] text-white tracking-tight mb-3">
            The Lab
          </h2>
          <p className="text-[var(--text-secondary)] text-base max-w-lg">
            A space for ongoing research, side prototypes, and experimental concepts.
          </p>
        </motion.div>

        {/* 3 Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {labProjects.map((item, i) => {
            const Icon = iconMap[item.icon] || FlaskConical;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6 }}
                className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 relative group flex flex-col justify-between hover:border-[rgba(0,255,136,0.2)] transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-9 h-9 border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent)] group-hover:border-[var(--accent)] transition-colors duration-300">
                      <Icon size={16} />
                    </div>
                    <span className="text-[9px] font-mono tracking-widest border border-[var(--border-subtle)] px-2.5 py-1 text-[var(--text-muted)] uppercase">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-2.5 group-hover:text-[var(--accent)] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[var(--accent)]">
                    {item.tag}
                  </span>
                  <span className="text-[10px] font-mono text-[var(--text-muted)]">
                    More coming soon
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
