"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Globe, Server, Smartphone, Database, Cloud, Cpu } from "lucide-react";
import { skills } from "@/app/data/portfolio";

const iconMap: Record<string, React.ElementType> = {
  Globe, Server, Smartphone, Database, Cloud, Cpu,
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [activeCategory, setActiveCategory] = useState(0);

  const active = skills[activeCategory];
  const Icon = iconMap[active.icon] || Globe;

  return (
    <section id="skills" className="section-pad relative">
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)" }}
      />

      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase">Capabilities</span>
          </div>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3rem)] text-white tracking-tight">
            What I Build
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-4">
          {/* Category tabs */}
          <div className="flex flex-col gap-1.5">
            {skills.map((skill, i) => {
              const TabIcon = iconMap[skill.icon] || Globe;
              const isActive = activeCategory === i;
              return (
                <motion.button
                  key={skill.category}
                  initial={{ opacity: 0, x: -24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                  onClick={() => setActiveCategory(i)}
                  className={`group flex items-center gap-3 p-4 text-left transition-all duration-250 border rounded-sm ${
                    isActive
                      ? "border-[var(--accent)] bg-[rgba(0,255,136,0.04)]"
                      : "border-[var(--border-subtle)] bg-transparent hover:border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.02)]"
                  }`}
                >
                  <TabIcon
                    size={14}
                    className={`flex-shrink-0 transition-colors duration-250 ${isActive ? "text-[var(--accent)]" : "text-[var(--text-muted)] group-hover:text-white"}`}
                  />
                  <span
                    className={`font-display font-bold text-xs tracking-widest transition-colors duration-250 ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)] group-hover:text-white"
                    }`}
                  >
                    {skill.category}
                  </span>
                  {isActive && (
                    <span className="ml-auto h-px w-4 bg-[var(--accent)] flex-shrink-0" />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Content panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="border border-[var(--border-subtle)] bg-[var(--bg-card)] rounded-sm p-6 md:p-8"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6 pb-6" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <div className="w-10 h-10 border border-[var(--accent)] flex items-center justify-center text-[var(--accent)] rounded-sm flex-shrink-0">
                  <Icon size={17} />
                </div>
                <div>
                  <h3 className="font-display font-black text-lg text-white tracking-tight">{active.category}</h3>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">
                    {active.technologies.length} technologies
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
                {active.description}
              </p>

              {/* Technology pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {active.technologies.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="tech-pill text-xs px-3 py-2"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>

              {/* Related projects */}
              {active.relatedProjects && active.relatedProjects.length > 0 && (
                <div className="pt-5" style={{ borderTop: "1px solid var(--border-subtle)" }}>
                  <p className="text-[9px] font-mono tracking-widest text-[var(--text-muted)] uppercase mb-3">
                    Used in
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.relatedProjects.map((proj) => (
                      <span
                        key={proj}
                        className="text-[10px] font-mono text-[var(--text-secondary)] border border-[var(--border-subtle)] px-3 py-1.5 hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200 cursor-default"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
