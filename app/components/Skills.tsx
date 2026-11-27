"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Globe, Server, Smartphone, Database, Cloud, Cpu } from "lucide-react";
import { skills } from "@/app/data/portfolio";
import KineticHeading from "./KineticHeading";

const ease = [0.16, 1, 0.3, 1] as const;

const iconMap: Record<string, React.ElementType> = {
  Globe, Server, Smartphone, Database, Cloud, Cpu,
};

/* Quick stats shown in the panel header */
const accentColors: Record<string, string> = {
  WEB:           "rgba(0,255,136,1)",
  BACKEND:       "rgba(99,102,241,1)",
  MOBILE:        "rgba(59,130,246,1)",
  DATABASE:      "rgba(245,158,11,1)",
  "CLOUD & DEVOPS": "rgba(20,184,166,1)",
  AI:            "rgba(232,121,249,1)",
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState(0);

  const skill = skills[active];
  const Icon  = iconMap[skill.icon] || Globe;
  const color = accentColors[skill.category] ?? "var(--accent)";

  return (
    <section id="skills" className="section-pad relative">
      {/* Right ambient glow */}
      <div
        className="absolute right-0 top-1/3 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)" }}
      />

      <div className="container-main">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="mb-16"
        >
          <div className="section-label mb-5">Capabilities</div>
          <KineticHeading
            text="What I Build"
            className="font-display font-black tracking-tight text-white mb-4 text-[clamp(2rem,4vw,3.25rem)]"
            accentIndices={[2]}
          />
          <p className="text-[var(--text-secondary)] text-[15px] max-w-md leading-relaxed">
            A full-stack engineer who ships across every layer — from UI to infrastructure.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-4">

          {/* Category tabs */}
          <div className="flex flex-col gap-1.5">
            {skills.map((s, i) => {
              const TabIcon = iconMap[s.icon] || Globe;
              const isActive = active === i;
              const tabColor = accentColors[s.category] ?? "var(--accent)";
              return (
                <motion.button
                  key={s.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.5, ease }}
                  onClick={() => setActive(i)}
                  className={`group flex items-center gap-3.5 px-5 py-4 text-left rounded-xl border transition-all duration-250 ${
                    isActive
                      ? "border-white/10 bg-white/[0.04]"
                      : "border-transparent hover:border-white/[0.06] hover:bg-white/[0.02]"
                  }`}
                >
                  {/* Color indicator */}
                  <div
                    className="w-1 h-7 rounded-full flex-shrink-0 transition-opacity duration-250"
                    style={{
                      background: tabColor,
                      opacity: isActive ? 1 : 0,
                    }}
                  />

                  <TabIcon
                    size={15}
                    className="flex-shrink-0 transition-colors duration-200"
                    style={{ color: isActive ? tabColor : "var(--text-muted)" }}
                  />

                  <span
                    className="font-display font-bold text-[11px] tracking-[0.18em] uppercase transition-colors duration-200"
                    style={{ color: isActive ? "#fff" : "var(--text-secondary)" }}
                  >
                    {s.category}
                  </span>

                  <span className="ml-auto text-[9px] font-mono text-[var(--text-muted)]">
                    {s.technologies.length}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Content panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="rounded-2xl border border-white/[0.07] bg-[var(--bg-card)] overflow-hidden"
            >
              {/* Panel header */}
              <div
                className="flex items-center gap-4 border-b border-white/[0.06]"
                style={{ padding: "28px 32px", background: `linear-gradient(120deg, ${color}08 0%, transparent 60%)` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border"
                  style={{ borderColor: `${color}30`, background: `${color}12` }}
                >
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <h3 className="font-display font-black text-[17px] text-white tracking-tight">
                    {skill.category}
                  </h3>
                  <p className="text-[10px] font-mono mt-0.5" style={{ color: `${color}cc` }}>
                    {skill.technologies.length} technologies
                  </p>
                </div>
              </div>

              {/* Panel body */}
              <div className="space-y-8" style={{ padding: "36px" }}>
                <p className="text-[14px] text-[var(--text-secondary)] leading-[1.75]">
                  {skill.description}
                </p>

                <div>
                  <p className="text-[9px] font-mono tracking-[0.2em] text-[var(--text-muted)] uppercase mb-3">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech, i) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.04 }}
                        className="tech-pill"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {skill.relatedProjects?.length > 0 && (
                  <div className="pt-6 border-t border-white/[0.05]">
                    <p className="text-[9px] font-mono tracking-[0.2em] text-[var(--text-muted)] uppercase mb-3">
                      Used in
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {skill.relatedProjects.map((proj) => (
                        <span
                          key={proj}
                          className="text-[10px] font-mono border border-white/[0.07] px-3 py-1.5 rounded-lg text-[var(--text-secondary)] hover:border-white/20 hover:text-white transition-colors cursor-default"
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
