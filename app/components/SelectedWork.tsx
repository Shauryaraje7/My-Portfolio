"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  ArrowUpRight,
  Smartphone,
  Globe,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  X,
  Sparkles,
  Layers,
  CheckCircle2
} from "lucide-react";
import { projects } from "@/app/data/portfolio";

const ease = [0.16, 1, 0.3, 1] as const;

type ProjectType = (typeof projects)[0];

/* ── Project Modal Window ── */
function ProjectModal({
  project,
  onClose
}: {
  project: ProjectType;
  onClose: () => void;
}) {
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const images = project.images || [];

  // Lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const isMobileApp = (project.mockupType as string) === "chalkmore-app" || (project.mockupType as string) === "agroconnect";

  // Auto-play slideshow timer (every 4 seconds)
  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setActiveImgIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-black/80 backdrop-blur-xl overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 20 }}
        transition={{ duration: 0.35, ease }}
        className="relative w-full max-w-5xl rounded-3xl border border-white/10 bg-[#0a0c10] text-white shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div
          className="flex items-center justify-between border-b border-white/10 bg-black/40 backdrop-blur-md"
          style={{ padding: "16px 28px" }}
        >
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: project.accentColor }}
            />
            <span className="font-mono text-xs text-white/60 tracking-wider uppercase">
              {project.id} — {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-all border border-white/10"
            aria-label="Close modal"
            style={{ padding: "8px" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Main Grid */}
        <div className="grid lg:grid-cols-12 gap-0 min-h-[540px]">
          {/* Left: Image Showcase & Sneak Peek */}
          <div
            className="lg:col-span-7 bg-[#050608] flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-white/10"
            style={{ padding: "28px" }}
          >
            {/* Main Active Image Display */}
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-black/90 flex items-center justify-center">
              {images.length > 0 ? (
                <div className="relative w-full h-full">
                  {images.map((img, idx) => (
                    <div
                      key={img}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                        idx === activeImgIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                      }`}
                    >
                      {isMobileApp ? (
                        <div className="w-full h-full flex items-center justify-center bg-[#080a0f]" style={{ padding: "16px" }}>
                          <div className="relative h-full aspect-[9/18] rounded-[22px] border-[3px] border-[#222838] overflow-hidden shadow-2xl bg-black">
                            <Image
                              src={img}
                              alt={`${project.title} sneak peek ${idx + 1}`}
                              fill
                              className="object-contain"
                              priority={idx === 0}
                            />
                          </div>
                        </div>
                      ) : (
                        <Image
                          src={img}
                          alt={`${project.title} sneak peek ${idx + 1}`}
                          fill
                          className="object-contain bg-black/50"
                          priority={idx === 0}
                        />
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3 text-white/40">
                  <Globe size={32} style={{ color: project.accentColor }} />
                  <span className="font-mono text-xs">Live Application Project</span>
                </div>
              )}

              {/* Image Navigation Overlays */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length)}
                    className="absolute left-3 z-20 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white/80 hover:text-white hover:bg-black/90 transition-all"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setActiveImgIndex((prev) => (prev + 1) % images.length)}
                    className="absolute right-3 z-20 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white/80 hover:text-white hover:bg-black/90 transition-all"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Sneak Peek Thumbnail Grid (Instant / Seamless Click & Auto-Next Indicator) */}
            {images.length > 1 && (
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles size={12} style={{ color: project.accentColor }} />
                    Sneak Peek Views (Auto-Playing)
                  </span>
                  <span className="text-[10px] font-mono text-white/40 font-semibold">
                    {activeImgIndex + 1} / {images.length}
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-2">
                  {images.map((img, idx) => (
                    <button
                      key={img}
                      onClick={() => setActiveImgIndex(idx)}
                      className={`relative aspect-video rounded-lg overflow-hidden border transition-all duration-300 ${
                        idx === activeImgIndex
                          ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/40 scale-105"
                          : "border-white/10 opacity-40 hover:opacity-100 hover:border-white/30"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        fill
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Project Details & Tech Info */}
          <div
            className="lg:col-span-5 flex flex-col justify-between space-y-5 bg-[#0a0c10]"
            style={{ padding: "32px" }}
          >
            <div className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-white mb-2 leading-tight">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-2">
                  <span
                    className="text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase"
                    style={{
                      color: project.accentColor,
                      backgroundColor: `${project.accentColor}15`,
                      border: `1px solid ${project.accentColor}35`
                    }}
                  >
                    {project.category}
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Layers size={13} /> Project Overview
                </h4>
                <p className="text-sm text-white/80 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles size={13} style={{ color: project.accentColor }} /> Key Platform Features
                  </h4>
                  <ul className="space-y-1.5">
                    {project.highlights.map((h: string) => (
                      <li key={h} className="text-xs text-white/75 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: project.accentColor }} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 size={13} /> Architecture &amp; Tech Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[11px] font-mono text-white/85 bg-white/[0.04] rounded-md border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex items-center gap-3">
              {project.url && project.url !== "#" ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary justify-center text-xs gap-2 font-mono"
                  style={{ backgroundColor: project.accentColor, color: "#000", padding: "14px 20px" }}
                >
                  Visit Live Site
                  <ExternalLink size={14} />
                </a>
              ) : (
                <span
                  className="flex-1 text-center text-xs font-mono text-white/40 bg-white/5 rounded-xl border border-white/10"
                  style={{ padding: "14px 20px" }}
                >
                  Client Confidential Project
                </span>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Card Visual Component with Smooth Fade ── */
function CardImageVisual({
  project,
}: {
  project: ProjectType;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = project.images || [];

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images]);

  if (images.length === 0) {
    return (
      <div className="w-full h-full bg-[#050a07] relative overflow-hidden select-none flex items-center justify-center">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, ${project.accentColor}1a 0%, transparent 60%)` }} />
        <div className="flex flex-col items-center gap-2 relative z-10">
          <Smartphone size={24} style={{ color: project.accentColor }} />
          <span className="text-xs font-mono text-white/50">{project.shortTitle}</span>
        </div>
      </div>
    );
  }

  const isMobileApp = (project.mockupType as string) === "chalkmore-app" || (project.mockupType as string) === "agroconnect";

  return (
    <div className="w-full h-full bg-[#06080b] relative overflow-hidden group/visual select-none">
      {/* Background Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-500 opacity-50 group-hover/visual:opacity-100"
        style={{ background: `radial-gradient(circle at 50% 30%, ${project.accentColor}22 0%, transparent 70%)` }}
      />

      {/* Stacked Images for Zero-Black Screen Transitions */}
      <div className="w-full h-full relative bg-[#040507]">
        {images.map((img, idx) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {isMobileApp ? (
              <div className="w-full h-full flex items-center justify-center bg-[#07090e] p-3">
                <div className="relative h-[90%] aspect-[9/18] rounded-[18px] border-[2px] border-[#1e2330] overflow-hidden shadow-2xl bg-black">
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              </div>
            ) : (
              <Image
                src={img}
                alt={`${project.title} screenshot ${idx + 1}`}
                fill
                className="object-cover object-top filter brightness-[0.92] group-hover/visual:brightness-100 group-hover/visual:scale-105 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            )}
          </div>
        ))}
      </div>

      {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-4 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-4" : "w-1.5 bg-white/30"
              }`}
              style={{ backgroundColor: idx === currentIndex ? project.accentColor : undefined }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Project Card Component ── */
function ProjectCard({
  project,
  index,
  featured,
  onOpenModal
}: {
  project: ProjectType;
  index: number;
  featured?: boolean;
  onOpenModal: (p: ProjectType) => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.09, ease }}
      onClick={() => onOpenModal(project)}
      className="group relative flex flex-col h-full rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[rgba(0,255,136,0.28)] transition-all duration-300 hover:shadow-[0_24px_64px_rgba(0,0,0,0.65)] cursor-pointer min-h-0"
    >
      {/* Visual Image Header */}
      <div
        className="relative overflow-hidden flex-shrink-0"
        style={{ height: featured ? "320px" : "240px" }}
      >
        <CardImageVisual project={project} />

        {/* Category Badges */}
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          {project.featured ? (
            <span className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-widest text-black bg-[var(--accent)] px-3 py-1 rounded-full uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
              Featured
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[9px] font-mono font-bold tracking-widest text-white bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full uppercase">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: project.accentColor }} />
              {project.category}
            </span>
          )}
        </div>

        {/* Sneak Peek Hint Badge */}
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-white bg-black/80 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full">
            <Sparkles size={10} style={{ color: project.accentColor }} />
            View Details
          </span>
        </div>

        {/* Bottom Fade */}
        <div
          className="absolute bottom-0 inset-x-0 h-10 pointer-events-none z-10"
          style={{ background: "linear-gradient(to bottom, transparent, var(--bg-card))" }}
        />
      </div>

      {/* Card Content Body */}
      <div className="flex flex-col flex-1 gap-5" style={{ padding: "28px" }}>
        <div className="flex-1">
          {/* Meta row */}
          <div className="flex items-center justify-between mb-2.5">
            <span
              className="text-[9px] font-mono tracking-[0.18em] font-bold uppercase"
              style={{ color: project.accentColor }}
            >
              {project.id} — {project.category}
            </span>
            <ArrowUpRight size={16} className="text-white/40 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-[18px] md:text-[20px] text-white mb-2.5 leading-[1.25] group-hover:text-[var(--accent)] transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-[13px] text-[var(--text-secondary)] leading-[1.7] line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Tech Tags */}
        <div className="pt-4 border-t border-white/[0.05]">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-pill">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Main SelectedWork Section ── */
export default function SelectedWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);

  const [featured, ...rest] = projects;

  return (
    <section id="work" className="section-pad">
      <div className="container-main">

        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease }}
          className="mb-16"
        >
          <div className="section-label mb-5">Selected Work</div>
          <h2 className="font-display font-black tracking-tight text-white mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}>
            Projects That Ship
          </h2>
          <p className="text-[var(--text-secondary)] text-[15px] max-w-md leading-relaxed">
            Click on any project to open detailed view &amp; sneak peek screenshot galleries.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="space-y-6">
          {/* Featured Row */}
          <div className="grid lg:grid-cols-1 gap-6">
            <ProjectCard
              project={featured}
              index={0}
              featured
              onOpenModal={(p) => setSelectedProject(p)}
            />
          </div>

          {/* Grid Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((p, i) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={i + 1}
                onOpenModal={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Window Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
