"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Layers, MapPin, Zap } from "lucide-react";
import { about, personalInfo } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div
        className="absolute -left-32 top-1/2 -translate-y-1/2 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)" }}
      />

      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-start">

          {/* Left — bio */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease }}
          >
            <div className="section-label mb-6">About</div>

            <h2
              className="font-display font-black tracking-tight text-white mb-7 leading-[1.08]"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)" }}
            >
              A little{" "}
              <span className="text-gradient">about me.</span>
            </h2>

            <div className="space-y-4 mb-8 max-w-lg">
              <p className="text-[15px] md:text-[16px] text-[var(--text-secondary)] leading-[1.8]">
                {about.bio}
              </p>
              <p className="text-[14px] md:text-[15px] text-[var(--text-secondary)]/85 leading-[1.8]">
                {about.bioSecondary}
              </p>
            </div>

            {/* Quick facts */}
            <div className="space-y-3">
              {[
                { label: "Role",     value: personalInfo.role },
                { label: "Location", value: "India · Open to remote & relocation" },
                { label: "Focus",    value: about.focus },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-baseline gap-3">
                  <span className="text-[9px] font-mono tracking-[0.18em] text-[var(--text-muted)] uppercase w-16 flex-shrink-0">
                    {label}
                  </span>
                  <span className="text-[13px] text-[var(--text-secondary)]">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — cards */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease }}
            className="flex flex-col gap-3"
          >
            {/* Engineering Approach card */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-white/10 transition-colors duration-300 group" style={{ padding: "28px" }}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl border border-[var(--border-subtle)] flex items-center justify-center flex-shrink-0 group-hover:border-[rgba(0,255,136,0.25)] group-hover:bg-[rgba(0,255,136,0.05)] transition-all duration-300">
                  <Layers size={16} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[8px] font-mono tracking-[0.2em] text-[var(--accent)] mb-2">APPROACH</p>
                  <h3 className="font-display font-bold text-white text-[15px] mb-1 leading-snug">
                    End-to-End Product Engineering
                  </h3>
                  <p className="text-[12px] text-[var(--text-secondary)]">
                    Architecture, full-stack systems &amp; production delivery
                  </p>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] mt-0.5">{about.focus}</p>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="text-[10px] font-mono text-[var(--text-muted)]">Domains</span>
                <span className="text-[11px] font-mono font-bold text-[var(--accent)]">{about.domains}</span>
              </div>
            </div>

            {/* Location card */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center gap-4 hover:border-white/10 transition-colors duration-300 group" style={{ padding: "20px 24px" }}>
              <MapPin size={14} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0" />
              <span className="text-[13px] text-[var(--text-secondary)]">
                Based in India · Open to remote &amp; relocation
              </span>
            </div>

            {/* Currently building card */}
            <div
              className="rounded-2xl border flex items-center gap-4"
              style={{
                padding: "20px 24px",
                borderColor: "rgba(0,255,136,0.16)",
                background: "rgba(0,255,136,0.028)",
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-glow-pulse flex-shrink-0" />
              <span className="text-[13px] text-[var(--text-secondary)]">
                Currently building with{" "}
                <span className="text-[var(--accent)] font-semibold">Liomonk</span>
              </span>
            </div>

            {/* CS student card */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center gap-4 hover:border-white/10 transition-colors group" style={{ padding: "20px 24px" }}>
              <Zap size={14} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0" />
              <span className="text-[13px] text-[var(--text-secondary)]">
                CS student who ships real products
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
