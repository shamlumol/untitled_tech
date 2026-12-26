"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const SECTORS = [
  {
    id: "retail",
    label: "Independent Retail",
    quote: "Warm counters, effortless stock, zero spreadsheet evenings.",
    summary:
      "Designed for boutique founders who want fast checkout paired with rich customer context right at the register.",
    accent: "#1F7A6D",
    metrics: [
      { value: "1.8s", label: "Median checkout time" },
      { value: "100%", label: "Offline resilience" },
      { value: "1 day", label: "Staff onboarding" },
    ],
  },
  {
    id: "creators",
    label: "Live Creators",
    quote: "Turn every drop into an intimate, high-converting moment.",
    summary:
      "Broadcast straight to your audience with clean pinned buy links that draw directly from the same live stock pool.",
    accent: "#C8624D",
    metrics: [
      { value: "4.6×", label: "Live conversion lift" },
      { value: "0.4s", label: "Pin sync speed" },
      { value: "24/7", label: "Shoppable replays" },
    ],
  },
  {
    id: "studios",
    label: "Growing Studios",
    quote: "One calm operating layer replacing five noisy dashboards.",
    summary:
      "Bring client histories, recurring billing, and live reporting together without sacrificing design standards or focus.",
    accent: "#5B54C7",
    metrics: [
      { value: "+42%", label: "Repeat retention" },
      { value: "2.4×", label: "Faster payouts" },
      { value: "360°", label: "Unified profiles" },
    ],
  },
  {
    id: "multi",
    label: "Multi-Location",
    quote: "Every branch aligned in real time under one clear ledger.",
    summary:
      "Track inventory transfers, regional sales velocity, and cross-store loyalty effortlessly from one quiet workspace.",
    accent: "#3B6FA8",
    metrics: [
      { value: "99.98%", label: "Platform uptime" },
      { value: "Live", label: "Cross-store sync" },
      { value: "1-click", label: "Executive exports" },
    ],
  },
];

export default function IndustrySwitcher() {
  const [activeId, setActiveId] = useState(SECTORS[0].id);
  const current = SECTORS.find((s) => s.id === activeId) || SECTORS[0];

  return (
    <section
      aria-label="Who we build for"
      className="relative w-full border-b border-ink/[0.08] py-14 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div>
            <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-ink-muted">
              Tailored Experience
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "105%", opacity: 0 }}
                  whileInView={{ y: "0%", opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  Built for teams that{" "}
                  <span className="font-editorial italic font-normal text-[#5B54C7] dark:text-[#C5BFFF]">
                    value craft.
                  </span>
                </motion.span>
              </span>
            </h2>
          </div>

          <Link
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-secondary hover:text-ink transition-colors"
          >
            <span className="border-b border-ink/25 pb-0.5 group-hover:border-ink">
              Discuss your workflow
            </span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Clean editorial underline tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-6 sm:gap-10 border-b border-ink/[0.1] pb-px -mx-5 px-5 sm:mx-0 sm:px-0">
          {SECTORS.map((sector) => {
            const active = sector.id === activeId;
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`relative shrink-0 pb-4 text-[14px] sm:text-[15px] font-medium transition-colors ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {sector.label}
                {active && (
                  <motion.span
                    layoutId="sectorActiveRule"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px]"
                    style={{ backgroundColor: sector.accent }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open crossfade showcase panel */}
        <div className="pt-12 sm:pt-14 min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            >
              <div className="lg:col-span-7">
                <span
                  className="text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{ color: current.accent }}
                >
                  {current.label}
                </span>
                <p className="mt-4 font-editorial italic text-3xl sm:text-5xl leading-[1.12] tracking-[-0.01em] text-ink">
                  “{current.quote}”
                </p>
                <p className="mt-5 max-w-xl text-[15.5px] sm:text-[16.5px] leading-[1.7] text-ink-secondary">
                  {current.summary}
                </p>
              </div>

              <div className="lg:col-span-5 glass-plane relative rounded-3xl px-5 sm:px-9 py-1 sm:py-2 overflow-hidden divide-y divide-white/55">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                />
                {current.metrics.map((m, idx) => (
                  <motion.div
                    key={`${current.id}-${m.label}`}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.38,
                      delay: 0.06 + idx * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="py-5 sm:py-6 flex items-baseline justify-between gap-4"
                  >
                    <span className="text-[11.5px] sm:text-[13px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-ink-muted">
                      {m.label}
                    </span>
                    <span
                      className="text-2xl sm:text-4xl font-medium tracking-[-0.03em] tabular-nums shrink-0"
                      style={{ color: current.accent }}
                    >
                      {m.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
