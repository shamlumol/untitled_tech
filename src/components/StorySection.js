"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/site";
import AnimatedCounter from "./AnimatedCounter";
import ScrollTextHighlight from "./ScrollTextHighlight";
import RotatingStamp from "./RotatingStamp";

export default function StorySection() {
  const { story } = siteConfig;
  const [selectedYear, setSelectedYear] = useState(story.milestones[story.milestones.length - 1].year);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const quoteX = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  const extraNotes = {
    "2022": "Started with 12 pilot retailers who wanted faster checkout without clunky hardware.",
    "2023": "Unified purchase history and loyalty notes into one shared customer graph.",
    "2024": "Enabled real-time live broadcasts connected directly to physical store stock.",
    "2026": "Delivered the calmest end-to-end commerce suite built for modern independent brands.",
  };

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative w-full border-b border-ink/[0.08] py-14 sm:py-28 scroll-mt-16 overflow-hidden"
    >
      {/* Lightweight GPU-only rotating organic pastel silhouette — zero SVG path morph lag */}
      <motion.svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute -right-32 top-8 w-[420px] h-[420px] opacity-[0.26] will-change-transform"
      >
        <path
          fill="#CFC8FF"
          d="M300,60 C410,55 520,140 535,265 C550,390 470,515 340,535 C210,555 85,465 70,335 C55,205 190,65 300,60 Z"
        />
      </motion.svg>

      <div className="relative mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              {story.eyebrow}
            </p>
            <motion.h2
              style={{ x: quoteX }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-5 font-editorial italic text-[2.25rem] sm:text-6xl xl:text-[4.2rem] leading-[1.06] tracking-[-0.01em] text-ink max-sm:!transform-none"
            >
              “{story.title}”
            </motion.h2>
          </div>

          <div className="lg:col-span-6 lg:pt-8 space-y-8 max-w-2xl">
            <ScrollTextHighlight
              text={story.paragraphs[0]}
              className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] leading-[1.48] text-ink"
            />
            {story.paragraphs.slice(1).map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="text-[16px] sm:text-[17px] leading-[1.75] text-ink-secondary"
              >
                {para}
              </motion.p>
            ))}

            <div className="pt-2 flex items-center gap-6">
              <RotatingStamp />
              <p className="text-[12.5px] uppercase tracking-[0.16em] text-ink-muted leading-relaxed">
                Designed, engineered &amp; maintained<br />
                as one calm, enduring system.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width hairline stats ledger with drawing horizontal rules */}
        <div className="relative mt-12 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 lg:divide-x divide-ink/[0.08]">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="origin-left absolute top-0 left-0 right-0 h-px bg-ink/[0.14]"
          />
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="origin-right absolute bottom-0 left-0 right-0 h-px bg-ink/[0.14]"
          />
          {story.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`py-6 sm:py-8 pr-4 lg:px-8 first:lg:pl-0 last:lg:pr-0 transition-colors hover:bg-white/20 ${
                idx < 2 ? "border-b lg:border-b-0 border-ink/[0.08]" : ""
              } ${idx % 2 === 1 ? "pl-4 sm:pl-6 border-l lg:border-l-0 border-ink/[0.08]" : ""}`}
            >
              <p className="text-3xl sm:text-5xl font-medium tracking-[-0.035em] text-ink">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-[12.5px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-ink-muted">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Interactive milestone strip — click any year to expand its story */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {story.milestones.map((m, idx) => {
            const active = selectedYear === m.year;
            return (
              <motion.button
                key={m.year}
                type="button"
                onClick={() => setSelectedYear(m.year)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`relative text-left border-t pt-5 transition-colors ${
                  active ? "border-[#5B54C7]" : "border-ink/[0.14] hover:border-ink/40"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeMilestoneBar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -top-px h-[2px] bg-[#5B54C7]"
                  />
                )}
                <span
                  className={`text-[12px] font-medium tabular-nums tracking-[0.1em] ${
                    active ? "text-[#5B54C7] dark:text-[#C5BFFF]" : "text-ink-muted"
                  }`}
                >
                  {m.year}
                </span>
                <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.015em] text-ink">
                  {m.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-ink-secondary">
                  {m.note}
                </p>
                <AnimatePresence initial={false}>
                  {active && extraNotes[m.year] && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden mt-2.5 italic font-editorial text-[17px] leading-snug text-[#5B54C7] dark:text-[#C5BFFF]"
                    >
                      {extraNotes[m.year]}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
