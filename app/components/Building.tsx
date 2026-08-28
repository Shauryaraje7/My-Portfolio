"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { personalInfo } from "@/app/data/portfolio";

function GithubIcon({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function LinkedinIcon({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

export default function Building() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="section-pad relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="container-main">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          className="mb-10 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-px w-6 bg-[var(--accent)]" />
            <span className="text-[10px] font-mono tracking-widest text-[var(--accent)] uppercase">
              Activity
            </span>
            <span className="h-px w-6 bg-[var(--accent)]" />
          </div>
          <h2 className="font-display font-black text-[clamp(1.8rem,3.5vw,2.5rem)] text-white tracking-tight mb-2">
            Always Building
          </h2>
          <p className="text-[var(--text-secondary)] text-sm max-w-md mx-auto">
            Explore code repositories, commits, and professional history across platforms.
          </p>
        </motion.div>

        {/* GitHub Graph Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 rounded-sm mb-10 max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <GithubIcon size={16} className="text-[var(--text-secondary)]" />
              <span className="text-xs font-mono text-[var(--text-secondary)]">
                Development Activity
              </span>
            </div>
            <span className="text-[9px] font-mono text-[var(--text-muted)] border border-[var(--border-subtle)] px-2 py-0.5">
              Visual Graphic
            </span>
          </div>

          <div className="overflow-x-auto pb-2 flex justify-center opacity-90 transition-opacity hover:opacity-100">
            <div className="min-w-max">
              <GitHubCalendar 
                username="shauryaraje7" 
                colorScheme="dark" 
                theme={{
                  dark: ['rgba(255,255,255,0.05)', 'rgba(0,255,136,0.3)', 'rgba(0,255,136,0.6)', 'rgba(0,255,136,0.8)', '#00ff88']
                }}
                fontSize={12}
                blockSize={11}
                blockMargin={4}
              />
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 hover:border-[var(--accent)] hover:text-[var(--accent)] text-white transition-all duration-300 group text-xs font-mono tracking-wider uppercase"
          >
            <GithubIcon size={15} />
            <span>Visit GitHub</span>
            <ExternalLink size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 py-3 hover:border-[#0077b5] hover:text-[#0077b5] text-white transition-all duration-300 group text-xs font-mono tracking-wider uppercase"
          >
            <LinkedinIcon size={15} />
            <span>Connect on LinkedIn</span>
            <ExternalLink size={12} className="opacity-50 group-hover:opacity-100 transition-opacity" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
