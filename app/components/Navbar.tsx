"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { personalInfo } from "@/app/data/portfolio";

const navLinks = [
  { label: "Work",       href: "#work" },
  { label: "Skills",     href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "About",      href: "#about" },
  { label: "Contact",    href: "#contact" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [active,    setActive]    = useState("");

  useEffect(() => {
    const onScroll = () => {
      // Reveal navbar once portal is opening / scroll past initial threshold
      setScrolled(window.scrollY > 280);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* lock body when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    setActive(href);
    if (window.__lenis) {
      window.__lenis.scrollTo(href, { duration: 1.2 });
    } else {
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{
          y: scrolled ? 0 : -80,
          opacity: scrolled ? 1 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: scrolled ? "auto" : "none" }}
        className={`fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-subtle)] bg-[rgba(5,5,5,0.92)] backdrop-blur-2xl`}
      >
        <div className="container-main h-[68px] flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => {
              if (window.__lenis) {
                window.__lenis.scrollTo(0, { duration: 1.2 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="font-display font-bold text-[13px] tracking-[0.22em] text-white uppercase hover:text-[var(--accent)] transition-colors duration-300 select-none cursor-pointer"
          >
            {personalInfo.nameShort}
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`relative px-4 py-2 text-[13px] font-medium transition-colors duration-200 rounded-sm group ${
                  active === link.href
                    ? "text-white"
                    : "text-[var(--text-secondary)] hover:text-white"
                }`}
              >
                {link.label}
                <span className={`absolute bottom-1 left-4 right-4 h-px bg-[var(--accent)] transition-transform duration-300 origin-left ${
                  active === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`} />
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-5">
            <span className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-hint)] tracking-wide">
              <span className="w-[6px] h-[6px] rounded-full bg-[var(--accent)] animate-glow-pulse" />
              Available
            </span>
            <button
              onClick={() => handleNav("#contact")}
              className="btn-primary py-[10px] px-5 text-[10px]"
            >
              Let's Talk
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative w-9 h-9 flex items-center justify-center text-white hover:text-[var(--accent)] transition-colors"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "x" : "m"}
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 md:hidden mobile-menu-overlay"
          >
            <div className="flex flex-col h-full pt-[68px] pb-12 px-8">
              {/* Links */}
              <div className="flex flex-col justify-center flex-1 gap-2">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ delay: 0.05 + i * 0.06, duration: 0.3 }}
                    onClick={() => handleNav(link.href)}
                    className="group flex items-center gap-4 text-left py-4 border-b border-[var(--border-subtle)] last:border-b-0"
                  >
                    <span className="font-mono text-[10px] text-[var(--text-muted)] w-5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display font-bold text-3xl text-white group-hover:text-[var(--accent)] transition-colors duration-200">
                      {link.label}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Bottom */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-2 text-[11px] font-mono text-[var(--text-muted)]"
              >
                <span className="w-[6px] h-[6px] rounded-full bg-[var(--accent)] animate-glow-pulse" />
                Available for opportunities
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
