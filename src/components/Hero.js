"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Plus } from "lucide-react";
import FluidRibbonArt from "./FluidRibbonArt";
import MagneticButton from "./MagneticButton";
import AnimatedCounter from "./AnimatedCounter";
import GlassTilt from "./GlassTilt";
import ScrambleText from "./ScrambleText";

const PRINCIPLES = [
  {
    num: "01",
    label: "Designed for clarity, never noise",
    detail: "Every screen earns its place so teams stay focused on what matters most.",
    color: "#C8624D",
  },
  {
    num: "02",
    label: "Engineered for effortless speed",
    detail: "Sub-second interactions and resilient offline-ready architecture by default.",
    color: "#5B54C7",
  },
  {
    num: "03",
    label: "Built to grow quietly with you",
    detail: "One cohesive foundation that adapts smoothly from your first launch to global scale.",
    color: "#1F7A6D",
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const [openPrinciple, setOpenPrinciple] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle dual-depth scroll parallax
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[calc(100vh-4rem)] border-b border-ink/[0.1] overflow-hidden flex flex-col justify-between"
    >
      {/* Silky ultra-slow interactive pastel silk-ribbon canvas */}
      <FluidRibbonArt />

      <div className="relative z-10 mx-auto w-full max-w-[1520px] flex-1 flex flex-col justify-between px-5 sm:px-10 lg:px-14 xl:px-20 pt-7 sm:pt-12 pb-8 sm:pb-12">
        {/* Top editorial margin strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[10.5px] sm:text-[11.5px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.22em] text-ink-muted"
        >
          <span>Independent Software Studio</span>
          <span className="hidden sm:inline">Design · Engineering · Systems</span>
          <span className="tabular-nums">Est. 2022 — ’26</span>
        </motion.div>

        {/* Tightly locked stepped magazine typography + interactive liquid-glass Philosophy panel */}
        <div className="my-auto py-6 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Main cohesive 3-line display lockup */}
            <motion.div style={{ y: titleY }} className="lg:col-span-9 xl:col-span-9">
              <h1 className="text-ink font-medium tracking-[-0.05em] leading-[0.88] sm:leading-[0.86] text-[3.25rem] sm:text-[6.2rem] md:text-[7.5rem] xl:text-[9.4rem] select-none">
                <span className="block overflow-hidden">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                    className="block"
                  >
                    <ScrambleText text="Untitled" />
                  </motion.span>
                </span>

                <span className="block overflow-hidden pl-[4%] sm:pl-[14%] lg:pl-[18%] -mt-0.5 sm:-mt-2 xl:-mt-3">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="block"
                  >
                    <ScrambleText text="Tech" />
                  </motion.span>
                </span>

                <span className="block overflow-hidden pl-[8%] sm:pl-[24%] lg:pl-[30%] -mt-0.5 sm:-mt-3 xl:-mt-4 pb-2">
                  <motion.span
                    initial={{ y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.16,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block font-editorial italic font-normal text-[1.14em] leading-[0.86] tracking-[-0.02em] bg-clip-text text-transparent animate-gradient-text"
                    style={{
                      backgroundImage:
                        "linear-gradient(100deg, #2B255E 0%, #5B54C7 35%, #9B6BE0 65%, #2B255E 100%)",
                    }}
                  >
                    Solutions.
                  </motion.span>
                </span>
              </h1>

              {/* Subtle aligned tagline right under the display lockup */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 sm:mt-6 pl-[8%] sm:pl-[24%] lg:pl-[30%] flex items-center gap-3 sm:gap-4"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="origin-left h-px w-6 sm:w-12 bg-ink/35 shrink-0"
                />
                <p className="text-[13.5px] sm:text-[16px] font-medium tracking-[0.03em] sm:tracking-[0.04em] text-ink-secondary">
                  Quiet software for ambitious brands.
                </p>
              </motion.div>
            </motion.div>

            {/* Interactive liquid-glass editorial manifesto panel with 3D tilt glare */}
            <motion.div
              style={{ y: panelY }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3"
            >
              <GlassTilt maxTilt={5} className="animate-gentle-float rounded-3xl">
                <div className="glass-plane glass-shimmer-beam relative rounded-3xl p-6 sm:p-7 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="font-editorial italic text-5xl leading-[0.6] text-[#5B54C7]/60 select-none">
                    “
                  </span>
                  <span className="text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink-muted">
                    Our Philosophy
                  </span>
                </div>

                <p className="mt-4 font-editorial italic text-[21px] sm:text-[23px] leading-[1.32] text-ink">
                  We replace cluttered software with calm, connected tools built
                  for teams who care how work feels.
                </p>

                {/* Interactive accordion principles */}
                <ul className="mt-5 pt-4 border-t border-white/55 divide-y divide-white/40">
                  {PRINCIPLES.map((item, idx) => {
                    const isOpen = openPrinciple === idx;
                    return (
                      <li key={item.num}>
                        <button
                          type="button"
                          onClick={() => setOpenPrinciple(isOpen ? -1 : idx)}
                          className="w-full py-2.5 flex items-center justify-between gap-3 text-left group"
                        >
                          <span className="flex items-center gap-2.5 text-[12.5px] font-medium text-ink/90 group-hover:text-ink transition-colors">
                            <span
                              className="h-1.5 w-1.5 rounded-full shrink-0 transition-transform duration-300 group-hover:scale-125"
                              style={{ backgroundColor: item.color }}
                            />
                            {item.label}
                          </span>
                          <Plus
                            className={`w-3.5 h-3.5 shrink-0 text-ink-muted transition-transform duration-300 ${
                              isOpen ? "rotate-45 text-ink" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden pl-4 pb-2.5 text-[12px] leading-[1.55] text-ink-secondary"
                            >
                              {item.detail}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  })}
                </ul>
                </div>
              </GlassTilt>
            </motion.div>
          </div>
        </div>

        {/* Bottom datum with animated drawing top hairline & count-up metrics */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.38 }}
          className="relative pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="origin-left absolute top-0 left-0 right-0 h-px bg-ink/[0.14]"
          />
          <div className="grid grid-cols-3 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-12">
            <div>
              <p className="text-lg sm:text-2xl font-medium tracking-[-0.025em] text-ink tabular-nums">
                <AnimatedCounter value="4,200+" />
              </p>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-ink-muted">
                Active teams
              </p>
            </div>
            <div className="h-7 w-px bg-ink/[0.12] hidden sm:block" />
            <div>
              <p className="text-lg sm:text-2xl font-medium tracking-[-0.025em] text-ink tabular-nums">
                <AnimatedCounter value="99.98%" />
              </p>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-ink-muted">
                Uptime
              </p>
            </div>
            <div className="h-7 w-px bg-ink/[0.12] hidden sm:block" />
            <div>
              <p className="text-lg sm:text-2xl font-medium tracking-[-0.025em] text-ink tabular-nums">
                24/7
              </p>
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-ink-muted">
                Human support
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-5 sm:gap-7 shrink-0">
            <Link
              href="#story"
              className="text-[12.5px] font-medium uppercase tracking-[0.16em] text-ink-muted hover:text-ink transition-colors"
            >
              Story
            </Link>
            <Link
              href="#contact"
              className="text-[12.5px] font-medium uppercase tracking-[0.16em] text-ink-muted hover:text-ink transition-colors"
            >
              Contact
            </Link>
            <MagneticButton strength={0.28}>
              <Link
                href="#products"
                className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-ink/86"
              >
                <span>Explore</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </Link>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
