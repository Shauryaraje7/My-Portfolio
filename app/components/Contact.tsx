"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ minHeight: "90vh", display: "flex", flexDirection: "column" }}
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 90%, rgba(0,255,136,0.07) 0%, transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[var(--bg-primary)] to-transparent pointer-events-none" />

      {/* ── Centred content — flex-1 + flex centering ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "96px 24px",
          position: "relative",
          zIndex: 10,
        }}
      >
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, ease }}
          style={{ width: "100%", maxWidth: "760px", textAlign: "center" }}
        >
          <div>

            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, ease }}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginBottom: "28px" }}
            >
              <span className="h-px w-8 bg-[var(--accent)]" />
              <span className="text-[10px] font-mono tracking-[0.24em] text-[var(--accent)] uppercase">
                Let&apos;s Connect
              </span>
              <span className="h-px w-8 bg-[var(--accent)]" />
            </motion.div>

            {/* Headline */}
            <div className="overflow-hidden mb-7">
              {["HAVE SOMETHING", "TO BUILD?"].map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "105%" }}
                    animate={inView ? { y: 0 } : {}}
                    transition={{ delay: 0.18 + i * 0.1, duration: 0.75, ease }}
                    className={`font-display font-black leading-[1.0] tracking-tight ${
                      i === 1 ? "text-gradient" : "text-white"
                    }`}
                    style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
                  >
                    {line}
                  </motion.div>
                </div>
              ))}
            </div>

            {/* Sub */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.42, ease }}
              style={{ color: "var(--text-secondary)", fontSize: "clamp(15px,2vw,17px)", lineHeight: 1.7, marginBottom: "48px", maxWidth: "480px", marginLeft: "auto", marginRight: "auto" }}
            >
              Let&apos;s turn your idea into something people can actually use.
              Open to full-time roles, freelance, and interesting projects.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.56, ease }}
              style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "12px", marginBottom: "48px" }}
            >
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-primary gap-2.5 px-8 py-[14px] text-[11px] w-full sm:w-auto justify-center"
              >
                <Mail size={14} />
                Email Me
                <ArrowUpRight size={13} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost gap-2.5 px-8 py-[14px] text-[11px] w-full sm:w-auto justify-center"
              >
                <LinkedinIcon size={13} />
                LinkedIn
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost gap-2.5 px-8 py-[14px] text-[11px] w-full sm:w-auto justify-center"
              >
                <GithubIcon size={13} />
                GitHub
              </a>
            </motion.div>

            {/* Email display */}
            <motion.a
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              href={`mailto:${personalInfo.email}`}
              className="font-mono text-[11px] md:text-[13px] text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-300"
            >
              {personalInfo.email}
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Footer — pushed to bottom naturally */}
      <footer
        className="relative border-t border-[var(--border-subtle)] bg-[rgba(8,8,8,0.7)]"
        style={{ zIndex: 10, backdropFilter: "blur(8px)", padding: "28px 0" }}
      >
        <div className="container-main flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-[12px] text-white tracking-[0.18em] mb-0.5">
              {personalInfo.name.toUpperCase()}
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)]">
              {personalInfo.role}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {personalInfo.techStack.map((tech) => (
              <span key={tech} className="text-[9px] font-mono text-[var(--text-muted)]">
                {tech}
              </span>
            ))}
          </div>

          <div className="text-[10px] font-mono text-[var(--text-muted)]">
            © {new Date().getFullYear()} {personalInfo.nameShort}
          </div>
        </div>
      </footer>
    </section>
  );
}
