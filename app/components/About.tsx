"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { about, personalInfo } from "@/app/data/portfolio";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div
        className="absolute -left-40 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.04) 0%, transparent 70%)" }}
      />

      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-start">

          {/* Left — Bio */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, ease: "easeOut" }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-6 bg-[var(--accent)]" />
              <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase">About</span>
            </div>
            <h2 className="font-display font-black text-[clamp(1.8rem,3.5vw,2.75rem)] text-white tracking-tight mb-6 leading-[1.1]">
              A little <span className="text-gradient">about me.</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-[15px] md:text-base leading-[1.75] max-w-lg">
              {about.bio}
            </p>
          </motion.div>

          {/* Right — Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col gap-3"
          >
            {/* Education */}
            <div
              className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 hover:border-[rgba(0,255,136,0.18)] transition-colors duration-300 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 border border-[var(--border-subtle)] flex items-center justify-center flex-shrink-0 group-hover:border-[var(--accent)] transition-colors duration-300">
                  <GraduationCap size={15} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors duration-300" />
                </div>
                <div>
                  <div className="text-[9px] font-mono tracking-widest text-[var(--accent)] mb-1.5">EDUCATION</div>
                  <h3 className="font-display font-bold text-white text-base mb-0.5">{about.university}</h3>
                  <p className="text-[13px] text-[var(--text-secondary)] mb-0.5">{about.degree}</p>
                  <p className="text-[12px] text-[var(--text-muted)] font-mono">{about.focus}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="text-[11px] text-[var(--text-muted)] font-mono">Expected Graduation</span>
                <span className="text-[11px] font-mono text-[var(--accent)]">{about.graduation}</span>
              </div>
            </div>

            {/* Location */}
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex items-center gap-3 hover:border-[rgba(255,255,255,0.1)] transition-colors duration-300 group">
              <MapPin size={13} className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0" />
              <span className="text-[13px] text-[var(--text-secondary)]">Based in India · Open to remote & relocation</span>
            </div>

            {/* Currently building */}
            <div
              className="border p-4 flex items-center gap-3"
              style={{ borderColor: "rgba(0,255,136,0.18)", background: "rgba(0,255,136,0.025)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_rgba(0,255,136,0.8)] flex-shrink-0" />
              <span className="text-[13px] text-[var(--text-secondary)] font-mono">
                Currently building with{" "}
                <span className="text-[var(--accent)]">Liomonk</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
