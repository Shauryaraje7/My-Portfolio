"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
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
  CheckCircle2,
  ArrowRight,
  ChevronDown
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

  const isMobileApp =
    (project.mockupType as string) === "chalkmore-app" ||
    (project.mockupType as string) === "agroconnect";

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
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 md:p-6 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.3, ease }}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl bg-[#090b0e] border border-white/10 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#06080b]">
          <div className="flex items-center gap-3">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: project.accentColor }}
            />
            <span className="font-mono text-xs text-white/50 uppercase tracking-widest">
              {project.category}
            </span>
            <span className="text-white/20">/</span>
            <span className="font-mono text-xs text-white font-medium">
              {project.shortTitle}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left: Images */}
          <div className="lg:col-span-7 p-6 flex flex-col justify-between bg-[#040507]">
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/60 border border-white/10 flex items-center justify-center">
              {images.length > 0 ? (
                <div className="relative w-full h-full">
                  {images.map((img, idx) => (
                    <div
                      key={img}
                      className={`absolute inset-0 transition-opacity duration-500 flex items-center justify-center p-3 ${
                        idx === activeImgIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    >
                      {isMobileApp ? (
                        <div className="relative h-full aspect-[9/19] rounded-2xl overflow-hidden border border-white/20 shadow-xl">
                          <Image
                            src={img}
                            alt={`${project.title} screenshot ${idx + 1}`}
                            fill
                            className="object-contain"
                            priority={idx === 0}
                          />
                        </div>
                      ) : (
                        <div className="relative w-full h-full rounded-lg overflow-hidden border border-white/10">
                          <Image
                            src={img}
                            alt={`${project.title} screenshot ${idx + 1}`}
                            fill
                            className="object-contain object-center"
                            priority={idx === 0}
                          />
                        </div>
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

              {images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImgIndex((prev) => (prev - 1 + images.length) % images.length)
                    }
                    className="absolute left-3 z-20 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white/80 hover:text-white hover:bg-black/90 transition-all"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImgIndex((prev) => (prev + 1) % images.length)
                    }
                    className="absolute right-3 z-20 p-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white/80 hover:text-white hover:bg-black/90 transition-all"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest flex items-center gap-1.5">
                    <Sparkles size={12} style={{ color: project.accentColor }} />
                    Gallery ({activeImgIndex + 1} of {images.length})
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

          {/* Right: Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5 bg-[#0a0c10] p-6 lg:p-8">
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
                      border: `1px solid ${project.accentColor}35`,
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
                    <Sparkles size={13} style={{ color: project.accentColor }} /> Key Highlights
                  </h4>
                  <ul className="space-y-1.5">
                    {project.highlights.map((h: string) => (
                      <li key={h} className="text-xs text-white/75 flex items-start gap-2">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                          style={{ backgroundColor: project.accentColor }}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 size={13} /> Tech Stack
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

            <div className="pt-6 border-t border-white/10 flex items-center gap-3">
              {project.url && project.url !== "#" ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 btn-primary justify-center text-xs gap-2 font-mono"
                  style={{
                    backgroundColor: project.accentColor,
                    color: "#000",
                    padding: "14px 20px",
                  }}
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

/* ── Panel Image Visual ── */
function PanelVisual({
  project,
  onOpenModal,
}: {
  project: ProjectType;
  onOpenModal: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = project.images || [];

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images]);

  const isMobile =
    (project.mockupType as string) === "chalkmore-app" ||
    (project.mockupType as string) === "agroconnect";

  return (
    <div
      onClick={onOpenModal}
      className="group/visual relative w-full aspect-[16/10] md:aspect-[16/9] lg:aspect-[16/10] rounded-2xl overflow-hidden bg-[#06080b] border border-white/10 hover:border-white/25 transition-all duration-500 shadow-2xl cursor-pointer select-none"
    >
      {/* Background Accent Glow */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-700 opacity-40 group-hover/visual:opacity-80"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${project.accentColor}25 0%, transparent 70%)`,
        }}
      />

      {/* Images */}
      {images.length > 0 ? (
        <div className="relative w-full h-full bg-[#030406] flex items-center justify-center p-4 md:p-6">
          {images.map((img, idx) => (
            <div
              key={img}
              className={`absolute inset-0 p-3 md:p-5 transition-opacity duration-700 ease-in-out flex items-center justify-center ${
                idx === currentIndex ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-95 pointer-events-none"
              }`}
            >
              {isMobile ? (
                <div className="relative h-full aspect-[9/19] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                  <Image
                    src={img}
                    alt={`${project.title} preview`}
                    fill
                    className="object-contain"
                    priority={idx === 0}
                  />
                </div>
              ) : (
                <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                  <Image
                    src={img}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover object-top"
                    priority={idx === 0}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-3">
          <Smartphone size={36} style={{ color: project.accentColor }} />
          <span className="font-mono text-sm text-white/50">{project.shortTitle}</span>
        </div>
      )}

      {/* Floating Click badge */}
      <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/80 group-hover/visual:text-white group-hover/visual:border-[var(--accent)] transition-all">
        <Sparkles size={12} style={{ color: project.accentColor }} />
        <span>Click for Gallery</span>
      </div>
    </div>
  );
}

/* ── Main Horizontal Panels Component (CodePen GSAP Pin & Scrub) ── */
export default function SelectedWork() {
  const panelsSectionRef = useRef<HTMLElement>(null);
  const panelsContainerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const currentPanelRef = useRef(0);
  const isScrollingPanelRef = useRef(false);
  const selectedProjectRef = useRef<ProjectType | null>(null);

  const [activePanel, setActivePanel] = useState(0);
  const [selectedProject, setSelectedProject] = useState<ProjectType | null>(null);

  useEffect(() => {
    selectedProjectRef.current = selectedProject;
  }, [selectedProject]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    const panelsContainer = panelsContainerRef.current;
    const section = panelsSectionRef.current;
    if (!panelsContainer || !section) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("#panels-container .panel");
      if (panels.length <= 1) return;

      const totalPanels = panels.length;

      // GSAP Horizontal Pinned ScrollTrigger Tween
      const tween = gsap.to(panels, {
        xPercent: -100 * (totalPanels - 1),
        ease: "none",
        scrollTrigger: {
          trigger: panelsContainer,
          pin: true,
          start: "top top",
          scrub: 0.35,
          end: () => "+=" + (panelsContainer.offsetWidth - window.innerWidth),
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (totalPanels - 1));
            currentPanelRef.current = index;
            setActivePanel(index);
          },
        },
      });

      tweenRef.current = tween;
    }, section);

    // Single wheel scroll advances/retreats one project panel at a time
    const handleWheel = (e: WheelEvent) => {
      if (selectedProjectRef.current) return;
      const st = tweenRef.current?.scrollTrigger;
      if (!st) return;

      const y = window.scrollY;
      const inSection = st.isActive || (y >= st.start - 2 && y <= st.end + 2);
      if (!inSection) return;

      if (Math.abs(e.deltaY) < 4) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      const curr = currentPanelRef.current;
      const next = curr + dir;
      const maxIndex = projects.length; // 4 projects + 1 wrap-up panel = 5 panels (0..4)

      if (next >= 0 && next <= maxIndex) {
        e.preventDefault();
        e.stopPropagation();

        if (!isScrollingPanelRef.current) {
          isScrollingPanelRef.current = true;
          navigateToPanel(next, 0.75);
          setTimeout(() => {
            isScrollingPanelRef.current = false;
          }, 650);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("wheel", handleWheel, { capture: true });
      ctx.revert();
    };
  }, []);

  // Smooth Navigation to specific panel index
  const navigateToPanel = (index: number, duration = 0.85) => {
    const tween = tweenRef.current;
    const panelsContainer = panelsContainerRef.current;
    if (!tween || !tween.scrollTrigger || !panelsContainer) return;

    const totalPanels = projects.length + 1; // 4 projects + 1 wrap-up panel
    const clamped = Math.max(0, Math.min(index, totalPanels - 1));
    currentPanelRef.current = clamped;
    setActivePanel(clamped);

    const totalScroll = tween.scrollTrigger.end - tween.scrollTrigger.start;
    const progress = clamped / (totalPanels - 1);
    const targetY = Math.round(tween.scrollTrigger.start + progress * totalScroll);

    if (window.__lenis) {
      window.__lenis.scrollTo(targetY, { duration, lock: true });
    } else {
      gsap.to(window, {
        scrollTo: { y: targetY, autoKill: false },
        duration,
        ease: "power2.inOut",
      });
    }
  };

  const totalPanelsCount = projects.length + 1; // 4 projects + panel 5

  return (
    <>
      {/* Horizontal Panels Section */}
      <section
        id="work"
        ref={panelsSectionRef}
        className="relative w-full overflow-hidden bg-[var(--bg-primary)] select-none"
      >
        {/* Fixed Top/Side Quick Nav Anchor Bar */}
        <div className="absolute top-4 md:top-6 inset-x-0 z-30 flex items-center justify-between px-4 sm:px-6 md:px-12 pointer-events-none">
          <div className="flex items-center gap-2.5 md:gap-3">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
            <span className="font-mono text-[10px] sm:text-xs text-white/50 tracking-[0.16em] sm:tracking-[0.2em] uppercase">
              <span className="sm:hidden">Selected Work</span>
              <span className="hidden sm:inline">Selected Work / Horizontal Showcase</span>
            </span>
          </div>

          {/* Quick Panel Anchor Dots */}
          <div className="flex items-center gap-2 pointer-events-auto bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
            {Array.from({ length: totalPanelsCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => navigateToPanel(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === activePanel
                    ? "w-6 h-2 bg-[var(--accent)]"
                    : "w-2 h-2 bg-white/20 hover:bg-white/50"
                }`}
                title={`Jump to Panel ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Panels Container (width: 500% = 5 full-screen horizontal panels) */}
        <div
          id="panels-container"
          ref={panelsContainerRef}
          className="flex flex-nowrap h-[100svh] w-[500%] will-change-transform"
        >
          {/* Projects Panels: 1 to 4 */}
          {projects.map((project, idx) => {
            const panelNumber = idx + 1;
            const hasPrev = idx > 0;
            const hasNext = true; // Always has next panel

            return (
              <article
                key={project.id}
                id={`panel-${panelNumber}`}
                className="panel relative w-[100vw] h-[100svh] flex-shrink-0 flex items-center px-4 sm:px-10 md:px-16 lg:px-24 overflow-hidden"
              >
                {/* Giant Architectural Background Number */}
                <h2 className="panel__number pointer-events-none">
                  {panelNumber}
                </h2>

                <div className="container-main w-full max-w-7xl mx-auto relative z-10 pt-14 pb-6 md:pt-16 md:pb-12">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-12 items-center">
                    {/* Left Column (col-6/7): Visual Showcase */}
                    <div className="lg:col-span-7">
                      <PanelVisual
                        project={project}
                        onOpenModal={() => setSelectedProject(project)}
                      />
                    </div>

                    {/* Right Column (col-6/5): Project Info & Navigation */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-4 md:space-y-6">
                      <div className="space-y-2.5 sm:space-y-4">
                        {/* Category & Live Badge */}
                        <div className="flex items-center gap-3">
                          <span
                            className="font-mono text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full"
                            style={{
                              color: project.accentColor,
                              backgroundColor: `${project.accentColor}18`,
                              border: `1px solid ${project.accentColor}35`,
                            }}
                          >
                            {project.category}
                          </span>
                          <span className="text-[11px] font-mono text-white/40">
                            Project {project.id} of 04
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white leading-tight">
                          {project.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed line-clamp-3 md:line-clamp-4">
                          {project.description}
                        </p>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tags.map((tag) => (
                            <span key={tag} className="tech-pill">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action & Anchor Navigation Row */}
                      <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="btn-primary text-xs font-mono"
                            style={{
                              backgroundColor: project.accentColor,
                              color: "#000",
                            }}
                          >
                            Explore Case Study
                            <ArrowUpRight size={14} />
                          </button>
                        </div>

                        {/* Panels Navigation: Prev / Next Anchor Links */}
                        <div className="panels-navigation flex items-center gap-3">
                          {hasPrev && (
                            <div className="nav-panel">
                              <button
                                onClick={() => navigateToPanel(idx - 1)}
                                className="anchor px-4 py-2 text-xs font-mono rounded-lg border border-white/15 bg-white/[0.04] text-white/75 hover:text-white hover:border-[var(--accent)] transition-all flex items-center gap-1.5"
                              >
                                <ChevronLeft size={14} />
                                Prev
                              </button>
                            </div>
                          )}

                          {hasNext && (
                            <div className="nav-panel">
                              <button
                                onClick={() => navigateToPanel(idx + 1)}
                                className="anchor px-4 py-2 text-xs font-mono rounded-lg border border-white/15 bg-white/[0.04] text-white/75 hover:text-white hover:border-[var(--accent)] transition-all flex items-center gap-1.5"
                              >
                                Next
                                <ChevronRight size={14} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Panel 5: Grand Transition to Skills & Experience */}
          <article
            id="panel-5"
            className="panel relative w-[100vw] h-[100svh] flex-shrink-0 flex items-center px-6 sm:px-10 md:px-16 lg:px-24 overflow-hidden"
          >
            <h2 className="panel__number pointer-events-none">5</h2>

            <div className="container-main w-full max-w-5xl mx-auto relative z-10 text-center flex flex-col items-center">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--accent-glow-subtle)] text-[11px] font-mono text-[var(--accent)] mb-6">
                <Sparkles size={13} />
                <span>End of Selected Work Showcase</span>
              </div>

              <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight leading-tight">
                Engineering at Scale, <br />
                <span className="text-gradient">From Concept to Deployment.</span>
              </h2>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mb-8 leading-relaxed">
                Explore the technical capabilities, full-stack architecture skills, and backend systems powering these production applications.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => {
                    const skillsEl = document.querySelector("#skills");
                    if (skillsEl && window.__lenis) {
                      window.__lenis.scrollTo(skillsEl, { duration: 1.2 });
                    } else if (skillsEl) {
                      skillsEl.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="btn-primary gap-2 text-xs font-mono"
                >
                  Explore Core Stack
                  <ArrowRight size={14} />
                </button>

                <div className="nav-panel">
                  <button
                    onClick={() => navigateToPanel(3)}
                    className="anchor px-5 py-3 text-xs font-mono rounded-lg border border-white/15 bg-white/[0.04] text-white/75 hover:text-white hover:border-[var(--accent)] transition-all flex items-center gap-2"
                  >
                    <ChevronLeft size={14} />
                    Back to Panel 4
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Interactive Window Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
