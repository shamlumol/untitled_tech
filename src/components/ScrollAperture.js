"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const THESIS = [
  {
    id: "craft",
    label: "Craft",
    line: "Every spacing unit, hairline, and curve is composed with quiet editorial discipline.",
  },
  {
    id: "speed",
    label: "Speed",
    line: "Transform-only GPU motion and lean architecture keep every gesture instant at 60fps.",
  },
  {
    id: "scale",
    label: "Scale",
    line: "Modular foundations that stay effortlessly simple from your first customer to thousands.",
  },
];

// Ultra-smooth architectural dark-glass section — zero scroll-bound scaleX/border-mask lag!
export default function ScrollAperture() {
  const [thesisId, setThesisId] = useState("craft");
  const current = THESIS.find((t) => t.id === thesisId) || THESIS[0];

  return (
    <section
      aria-label="Precision statement"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-14"
    >
      <motion.div
        data-nav-theme="dark"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[1520px] overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] border border-white/[0.16] bg-[#0E0E15] text-white py-16 sm:py-32 px-5 sm:px-12 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_24px_56px_-22px_rgba(17,17,24,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 65% at 50% 50%, rgba(124,114,255,0.22) 0%, rgba(242,150,130,0.08) 48%, transparent 78%)",
          }}
        />

        {/* Lightweight static-size CSS rotating optical rings (zero scroll repaint!) */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] sm:w-[500px] sm:h-[500px] rounded-full border border-white/[0.1] will-change-transform"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#A49BFF]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full bg-[#5CE0BF]" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] sm:w-[360px] sm:h-[360px] rounded-full border border-white/[0.14] will-change-transform"
        >
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-2 w-2 rounded-full bg-[#FF9A84]" />
        </motion.div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/55">
            Architectural Motion
          </p>
          <h2 className="mt-4 sm:mt-5 text-[2.1rem] sm:text-6xl lg:text-[5rem] font-medium tracking-[-0.04em] leading-[1.04]">
            Precision meets{" "}
            <span
              className="font-editorial italic font-normal text-[1.12em] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(95deg, #B8B1FF 0%, #FFC2B0 48%, #8FE8D1 100%)",
              }}
            >
              momentum.
            </span>
          </h2>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/[0.14] bg-white/[0.06] p-1">
            {THESIS.map((t) => {
              const active = t.id === thesisId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThesisId(t.id)}
                  className={`relative rounded-full px-5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    active ? "text-[#0E0E15]" : "text-white/65 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="apertureThesisPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 min-h-[52px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="max-w-lg mx-auto text-[15px] sm:text-[16.5px] leading-[1.65] text-white/70"
              >
                {current.line}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
