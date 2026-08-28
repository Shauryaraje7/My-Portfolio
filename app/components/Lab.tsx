"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Cpu, Layers, FlaskConical, ArrowUpRight } from "lucide-react";
import { labProjects } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Layers,
  FlaskConical,
};

const tagColors: Record<string, string> = {
  AI:        "rgba(232,121,249,1)",
  Design:    "rgba(59,130,246,1)",
  Prototype: "rgba(245,158,11,1)",
};

export default function Lab() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="lab" className="section-pad relative overflow-hidden">
      <div className="container-main">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="mb-16"
        >
          <div className="section-label mb-5">Experiments &amp; R&amp;D</div>
          <h2
            className="font-display font-black tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            The Lab
          </h2>
          <p className="text-[var(--text-secondary)] text-[15px] max-w-md leading-relaxed">
            A space for ongoing research, side prototypes, and experimental concepts.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {labProjects.map((item, i) => {
            const Icon  = iconMap[item.icon] || FlaskConical;
            const color = tagColors[item.tag] ?? "var(--accent)";

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.6, ease }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between hover:border-white/10 transition-all duration-300 group relative overflow-hidden"
                style={{ padding: "32px" }}
              >
                {/* Background accent glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 80% 20%, ${color}08 0%, transparent 60%)` }}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-7">
                    <div
                      className="w-10 h-10 rounded-xl border flex items-center justify-center transition-all duration-300"
                      style={{
                        borderColor: "var(--border-subtle)",
                        color,
                      }}
                    >
                      <Icon size={17} />
                    </div>
                    <span
                      className="text-[8px] font-mono tracking-[0.18em] border px-2.5 py-1 rounded-full uppercase"
                      style={{ borderColor: "var(--border-subtle)", color: "var(--text-muted)" }}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-[16px] text-white mb-2.5 leading-snug group-hover:text-white transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.72] mb-8">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-white/[0.05] relative">
                  <span
                    className="text-[9px] font-mono font-bold tracking-[0.16em] uppercase"
                    style={{ color }}
                  >
                    {item.tag}
                  </span>
                  <span className="text-[9px] font-mono text-[var(--text-muted)]">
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
