"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ExternalLink, Activity, ShieldCheck, Cpu, Smartphone, Database, Globe, CheckCircle2 } from "lucide-react";
import { projects } from "@/app/data/portfolio";

// ── 1. CARELIXY — Medical AI Platform Visual ──
function CarelixyVisual() {
  return (
    <div className="w-full h-full bg-[#060807] p-6 flex flex-col justify-between relative overflow-hidden select-none">
      {/* Subtle radial background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 70% 30%, rgba(0,255,136,0.12) 0%, transparent 60%)",
        }}
      />

      {/* App Header Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[rgba(0,255,136,0.15)] border border-[rgba(0,255,136,0.3)] flex items-center justify-center text-[var(--accent)]">
            <Activity size={16} />
          </div>
          <div>
            <div className="text-xs font-bold text-white tracking-wide font-display">Platform Interface</div>
            <div className="text-[10px] font-mono text-[var(--accent)]">Healthcare Module</div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="flex items-center gap-3 my-auto relative z-10">
        {[
          { icon: ShieldCheck, title: "Document", tag: "Input" },
          { icon: Cpu, title: "AI Processing", tag: "Analysis" },
          { icon: Activity, title: "Workflow", tag: "Output" },
        ].map((item, i) => (
          <div key={i} className="flex-1 flex items-center gap-2">
            <div className="flex-1 p-3 rounded-lg bg-[rgba(255,255,255,0.03)] border border-white/08 hover:border-[rgba(0,255,136,0.3)] transition-all duration-300">
              <div className="flex items-center justify-between mb-2">
                <item.icon size={14} className="text-[var(--accent)]" />
                <span className="text-[9px] font-mono text-white/40">{item.tag}</span>
              </div>
              <div className="text-[11px] font-bold text-white font-display truncate">{item.title}</div>
            </div>
            {i < 2 && (
              <div className="flex-shrink-0 text-white/20">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom Status bar */}
      <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-3 border-t border-white/08 relative z-10">
        <span>Platform UI Component</span>
        <span className="text-[var(--accent)] font-semibold">Carelixy</span>
      </div>
    </div>
  );
}

// ── 2. CHALKMORE — School ERP Visual ──
function ChalkmoreVisual() {
  return (
    <div className="w-full h-full bg-[#070710] p-6 flex flex-col justify-between relative overflow-hidden select-none">
      {/* Indigo backdrop glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 80% 20%, rgba(99,102,241,0.15) 0%, transparent 60%)",
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3.5 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[rgba(99,102,241,0.2)] border border-[rgba(99,102,241,0.35)] flex items-center justify-center text-[#818cf8]">
            <Database size={14} />
          </div>
          <div>
            <div className="text-xs font-bold text-white font-display">Administration</div>
            <div className="text-[10px] font-mono text-[#818cf8]">ERP Dashboard</div>
          </div>
        </div>
      </div>

      {/* Feature Row Cards */}
      <div className="grid grid-cols-2 gap-3 my-auto relative z-10">
        {[
          { title: "Students", tag: "Records" },
          { title: "Teachers", tag: "Staff" },
          { title: "Attendance", tag: "Daily" },
          { title: "Academic", tag: "Management" }
        ].map((item, i) => (
          <div key={i} className="p-3 rounded-lg bg-[rgba(255,255,255,0.03)] border border-white/08 space-y-1 hover:border-[rgba(99,102,241,0.3)] transition-colors">
            <div className="text-[9px] font-mono text-[#818cf8] font-bold">{item.tag}</div>
            <div className="text-[11px] font-semibold text-white">{item.title}</div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-[10px] font-mono text-white/40 pt-3 border-t border-white/08 relative z-10">
        <span>Internal Dashboard</span>
        <span className="text-[#818cf8]">Chalkmore</span>
      </div>
    </div>
  );
}

// ── 3. AGROCONNECT — Mobile App Visual ──
function AgroConnectVisual() {
  return (
    <div className="w-full h-full bg-[#050906] flex items-center justify-center relative overflow-hidden select-none">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 30% 50%, rgba(16,185,129,0.12) 0%, transparent 60%)",
        }}
      />

      <div className="flex items-center justify-center gap-5 relative z-10 mt-6">
        {/* Phone 1 */}
        <div className="w-[110px] h-[170px] rounded-[20px] border-[4px] border-[#1a2e22] bg-[#09120c] p-2.5 shadow-xl flex flex-col relative transform -rotate-[8deg] translate-y-3">
          <div className="w-8 h-1 bg-[#1a2e22] rounded-full mx-auto mb-3" />
          <div className="flex-1 space-y-2.5">
            <div className="h-3 w-1/2 bg-[rgba(16,185,129,0.2)] rounded-sm" />
            <div className="p-2 rounded bg-white/05 border border-white/05 text-[9px] text-white/70">Farmer</div>
            <div className="p-2 rounded bg-white/05 border border-white/05 text-[9px] text-white/70">Field Visit</div>
          </div>
        </div>

        {/* Phone 2 */}
        <div className="w-[120px] h-[185px] rounded-[22px] border-[4px] border-[#203a2b] bg-[#0c1810] p-3 shadow-2xl flex flex-col relative z-20">
          <div className="w-8 h-1 bg-[#203a2b] rounded-full mx-auto mb-3" />
          <div className="flex items-center gap-1.5 mb-3">
             <Smartphone size={10} className="text-[#10b981]" />
             <span className="text-[9px] font-bold text-white">App UI</span>
          </div>
          <div className="flex-1 space-y-2">
            <div className="p-2 rounded bg-[rgba(16,185,129,0.1)] border border-[rgba(16,185,129,0.2)] text-[10px] text-[#10b981] font-semibold">Data Collection</div>
            <div className="p-2 rounded bg-white/05 border border-white/05 text-[10px] text-white/80">Audit Workflow</div>
            <div className="p-2 rounded bg-white/05 border border-white/05 text-[10px] text-white/80">FSP</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 4. PUBLISHED MOBILE APP — Play Store Visual ──
function PlayStoreVisual({ accent }: { accent: string }) {
  return (
    <div className="w-full h-full bg-[#0a0802] flex items-center justify-center relative overflow-hidden select-none">
      {/* Gold backdrop glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accent}18 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 flex items-center gap-8 mt-4">
        {/* Smartphone mockup */}
        <div className="w-[110px] h-[190px] rounded-[20px] border-[4px] border-[#2a2410] bg-[#050505] shadow-[0_0_30px_rgba(234,179,8,0.15)] relative flex flex-col">
           <div className="absolute top-0 inset-x-0 h-4 bg-[#2a2410] rounded-t-[14px] flex justify-center items-center">
              <div className="w-6 h-[2px] bg-white/20 rounded-full" />
           </div>
           {/* Abstract App UI */}
           <div className="flex-1 pt-7 p-3 space-y-3">
              <div className="w-full aspect-square rounded-xl border border-white/10 flex items-center justify-center shadow-inner" style={{ background: `linear-gradient(135deg, ${accent}20 0%, transparent 100%)` }}>
                 <Globe size={24} className="text-[#facc15]" />
              </div>
              <div className="space-y-1.5">
                 <div className="w-3/4 h-2 bg-white/20 rounded-full" />
                 <div className="w-1/2 h-2 bg-white/10 rounded-full" />
              </div>
              <div className="w-full h-6 bg-[rgba(255,255,255,0.05)] rounded-md" />
           </div>
        </div>

        {/* Info */}
        <div className="space-y-4">
           <div className="inline-flex items-center gap-2 text-[10px] font-mono font-bold tracking-widest text-black bg-[#facc15] px-3 py-1.5 rounded uppercase">
             <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
             LIVE ON PLAY STORE
           </div>
           <div className="flex items-center gap-2 px-3 py-2 bg-[rgba(255,255,255,0.03)] border border-white/05 rounded-lg">
             <Smartphone size={14} className="text-white/40" />
             <span className="text-[10px] font-mono text-white/60">Android App</span>
           </div>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ type, accent }: { type: string; accent: string }) {
  switch (type) {
    case "carelixy": return <CarelixyVisual />;
    case "chalkmore": return <ChalkmoreVisual />;
    case "agroconnect": return <AgroConnectVisual />;
    case "playstore": return <PlayStoreVisual accent={accent} />;
    default: return <CarelixyVisual />;
  }
}

function ProjectCard({ project, index, featured }: { project: typeof projects[0]; index: number; featured?: boolean }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
      className="group relative flex flex-col h-full rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[rgba(0,255,136,0.3)] transition-all duration-400 hover:shadow-[0_16px_48px_rgba(0,0,0,0.5)]"
    >
      {/* Top Graphic Header Area */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ height: featured ? "260px" : "210px" }}
      >
        <ProjectVisual type={project.mockupType} accent={project.accentColor} />

        {/* Clean Pill Badge inside visual area top-left */}
        <div className="absolute top-4 left-4 z-20">
          {project.featured ? (
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-black bg-[var(--accent)] px-3 py-1 rounded-full uppercase shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
              Featured Project
            </span>
          ) : project.badge ? (
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-widest text-black px-3 py-1 rounded-full uppercase shadow-md"
              style={{ background: project.accentColor }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
              {project.badge}
            </span>
          ) : null}
        </div>

        {/* Subtle overlay gradient at visual bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--bg-card))" }}
        />
      </div>

      {/* Card Body Area — Generous p-7 padding */}
      <div className="p-6 md:p-7 flex flex-col flex-1 justify-between space-y-5">
        <div>
          {/* Metadata Row */}
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase font-semibold">
              {project.id} // {project.category}
            </span>
            {project.url && project.url !== "#" && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 hover:text-[var(--accent)] transition-colors p-1"
                aria-label={`Open ${project.title}`}
              >
                <ArrowUpRight size={17} />
              </a>
            )}
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-lg md:text-xl text-white mb-3 leading-snug group-hover:text-[var(--accent)] transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Bottom Section: Tech Pills + Clean Action Link */}
        <div className="space-y-4 pt-2 border-t border-white/06">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-pill">
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-1">
            <a
              href={project.url !== "#" ? project.url : undefined}
              target={project.url !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-white/80 hover:text-[var(--accent)] transition-all group/link"
            >
              <span>{project.mockupType === "playstore" ? "View on Play Store" : "Explore Project Details"}</span>
              <ExternalLink size={12} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function SelectedWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <section id="work" className="section-pad relative">
      <div className="container-main">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase font-semibold">
              Selected Work
            </span>
          </div>
          <h2 className="font-display font-black text-[clamp(2rem,4vw,3.2rem)] text-white mb-3 tracking-tight">
            Featured Projects
          </h2>
          <p className="text-[var(--text-secondary)] text-base max-w-lg">
            Real production applications, client work, and software systems I've engineered.
          </p>
        </motion.div>

        {/* Featured + Grid Layout */}
        <div className="space-y-6">
          {/* Top row: Carelixy (wide) + Chalkmore */}
          <div className="grid lg:grid-cols-[1.35fr_1fr] gap-6">
            <ProjectCard project={featured} index={0} featured />
            <ProjectCard project={rest[0]} index={1} />
          </div>
          {/* Bottom row: AgroConnect + Play Store App */}
          <div className="grid md:grid-cols-2 gap-6">
            {rest.slice(1).map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i + 2} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
