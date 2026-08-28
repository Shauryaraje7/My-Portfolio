"use client";

import { motion } from "framer-motion";

const codeLines = [
  { text: "const product = await build({", color: "#f0f0f0" },
  { text: '  stack: ["Next.js", "FastAPI"],', color: "#00ff88" },
  { text: '  target: "production",', color: "#6366f1" },
  { text: '  client: "startup",', color: "#f59e0b" },
  { text: "  quality: Infinity,", color: "#00d4ff" },
  { text: "});", color: "#f0f0f0" },
  { text: "", color: "" },
  { text: "// Shipped. ✓", color: "#444" },
];

const floatingCards = [
  { label: "React Native", top: "10%", right: "-5%", delay: 0 },
  { label: "TypeScript", top: "60%", right: "-8%", delay: 0.5 },
  { label: "AWS", top: "80%", left: "0%", delay: 1 },
  { label: "FastAPI", top: "15%", left: "-2%", delay: 0.8 },
];

export default function HeroVisual() {
  return (
    <div className="relative w-full h-[600px] flex items-center justify-center">
      {/* Main Browser Window */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute glass border border-[var(--border-subtle)] rounded-lg overflow-hidden w-[380px]"
        style={{ boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)" }}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)] bg-[rgba(255,255,255,0.02)]">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 mx-3 h-6 rounded-full bg-[rgba(255,255,255,0.04)] border border-[var(--border-subtle)] flex items-center px-3">
            <span className="text-[10px] text-[var(--text-muted)] font-mono truncate">
              carelixy.com/dashboard
            </span>
          </div>
        </div>

        {/* UI Mockup */}
        <div className="p-4 bg-[#090909]">
          {/* Nav bar mockup */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2 items-center">
              <div className="w-6 h-6 rounded bg-[var(--accent)] opacity-80" />
              <div className="h-2 w-20 rounded bg-[rgba(255,255,255,0.08)]" />
            </div>
            <div className="flex gap-2">
              <div className="h-2 w-12 rounded bg-[rgba(255,255,255,0.06)]" />
              <div className="h-2 w-10 rounded bg-[rgba(255,255,255,0.06)]" />
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: "Patients", value: "2,847", color: "var(--accent)" },
              { label: "Sessions", value: "148", color: "#6366f1" },
              { label: "Reports", value: "92%", color: "#00d4ff" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-2.5 rounded bg-[rgba(255,255,255,0.03)] border border-[var(--border-subtle)]"
              >
                <div className="text-[10px] text-[var(--text-muted)] mb-1">{stat.label}</div>
                <div
                  className="text-sm font-bold font-mono"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Chart mockup */}
          <div className="rounded bg-[rgba(255,255,255,0.02)] border border-[var(--border-subtle)] p-3 mb-3">
            <div className="h-2 w-24 rounded bg-[rgba(255,255,255,0.06)] mb-3" />
            <div className="flex items-end gap-1 h-14">
              {[30, 55, 40, 70, 45, 85, 60, 90, 50, 75, 40, 95].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 1 + i * 0.05, duration: 0.6, ease: "easeOut" }}
                  className="flex-1 rounded-sm"
                  style={{
                    background: `linear-gradient(180deg, ${i % 3 === 0 ? "var(--accent)" : i % 3 === 1 ? "#6366f1" : "#00d4ff"} 0%, transparent 100%)`,
                    opacity: 0.7,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div className="flex gap-2">
            <div className="flex-1 h-8 rounded bg-[rgba(0,255,136,0.08)] border border-[rgba(0,255,136,0.15)] flex items-center px-2">
              <div className="h-1.5 w-16 rounded bg-[var(--accent)] opacity-60" />
            </div>
            <div className="w-8 h-8 rounded bg-[rgba(255,255,255,0.04)] border border-[var(--border-subtle)]" />
          </div>
        </div>
      </motion.div>

      {/* Terminal Window (behind and offset) */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-16 left-0 glass border border-[var(--border-subtle)] rounded-lg overflow-hidden w-[280px]"
        style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
      >
        <div className="flex items-center gap-2 px-3 py-2 border-b border-[var(--border-subtle)] bg-[rgba(0,0,0,0.4)]">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-[10px] text-[var(--text-muted)] font-mono ml-1">
            terminal
          </span>
        </div>
        <div className="p-4 font-mono text-[11px] leading-relaxed bg-[#060606]">
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5 + i * 0.15 }}
              style={{ color: line.color || "transparent" }}
            >
              {line.text || "\u00A0"}
            </motion.div>
          ))}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-1.5 h-3.5 bg-[var(--accent)] ml-0.5 align-middle"
          />
        </div>
      </motion.div>

      {/* Mobile Mockup */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.5 }}
        className="absolute top-8 right-0 glass border border-[var(--border-subtle)] rounded-2xl overflow-hidden w-[120px]"
        style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}
      >
        <div className="p-2 bg-[#090909]">
          <div className="w-8 h-1 rounded-full bg-[rgba(255,255,255,0.1)] mx-auto mb-3" />
          <div className="flex flex-col gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded bg-[rgba(255,255,255,0.04)] border border-[var(--border-subtle)] p-2">
                <div className="h-1 w-12 rounded bg-[rgba(255,255,255,0.08)] mb-1.5" />
                <div className="h-1 w-8 rounded bg-[rgba(0,255,136,0.3)]" />
              </div>
            ))}
          </div>
          <div className="mt-3 h-7 rounded-full bg-[rgba(0,255,136,0.15)] border border-[rgba(0,255,136,0.2)] flex items-center justify-center">
            <div className="h-1.5 w-10 rounded bg-[var(--accent)] opacity-80" />
          </div>
        </div>
      </motion.div>

      {/* Floating tech pills */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2 + card.delay, duration: 0.5 }}
          style={{
            position: "absolute",
            top: card.top,
            right: card.right,
            left: card.left,
          }}
          className="glass border border-[var(--border-subtle)] px-3 py-1.5 text-[10px] font-mono text-[var(--text-secondary)] whitespace-nowrap"
        >
          {card.label}
        </motion.div>
      ))}

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none rounded-full"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(0,255,136,0.05) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
