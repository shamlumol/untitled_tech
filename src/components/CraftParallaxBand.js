"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const PILLARS = [
  {
    num: "01",
    title: "Calm Craft",
    note: "Every spacing unit, curve, and transition is tuned to reduce visual noise.",
    accent: "#5B54C7",
    wash: "rgba(220, 214, 255, 0.45)",
  },
  {
    num: "02",
    title: "Instant Flow",
    note: "Zero bloated scripts or jarring page jumps — everything glides at 60fps.",
    accent: "#C8624D",
    wash: "rgba(255, 224, 214, 0.48)",
  },
  {
    num: "03",
    title: "Deep Clarity",
    note: "Information surfaces only when needed, keeping teams oriented and confident.",
    accent: "#1F7A6D",
    wash: "rgba(206, 240, 230, 0.48)",
  },
  {
    num: "04",
    title: "Built to Last",
    note: "Thoughtful modular architecture ready to adapt as your brand evolves.",
    accent: "#3B6FA8",
    wash: "rgba(206, 228, 252, 0.48)",
  },
];

export default function CraftParallaxBand() {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(null);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onTheme = (e) => setDark(Boolean(e.detail));
    window.addEventListener("uts:theme-changed", onTheme);
    return () => window.removeEventListener("uts:theme-changed", onTheme);
  }, []);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Opposing horizontal drift for kinetic depth while scrolling
  const driftA = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const driftB = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={ref}
      aria-label="Design principles"
      className="relative w-full border-b border-ink/[0.08] py-14 sm:py-24 overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-ink-muted mb-7 sm:mb-10">
          How We Build — Hover each principle
        </p>

        <div
          style={{ perspective: "900px" }}
          className="divide-y divide-ink/[0.1] border-y border-ink/[0.1]"
        >
          {PILLARS.map((p, idx) => {
            const isActive = hovered === idx;
            return (
              <motion.div
                key={p.num}
                style={{ x: idx % 2 === 0 ? driftA : driftB, transformStyle: "preserve-3d" }}
                initial={{ opacity: 0, rotateX: 28, y: 24 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHovered(idx)}
                onMouseLeave={() => setHovered(null)}
                animate={{
                  backgroundColor: isActive
                    ? dark
                      ? "rgba(255,255,255,0.06)"
                      : p.wash
                    : "rgba(255,255,255,0)",
                }}
                className="group relative py-5 sm:py-8 px-2 sm:px-6 -mx-1 sm:-mx-6 grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-6 items-center cursor-default rounded-2xl origin-top max-sm:!transform-none"
              >
                <span
                  className="md:col-span-1 text-[12px] font-semibold tabular-nums transition-colors"
                  style={{ color: isActive ? p.accent : undefined }}
                >
                  {p.num}
                </span>

                <h3
                  className="md:col-span-5 text-2xl sm:text-5xl font-medium tracking-[-0.035em] transition-transform duration-300 group-hover:translate-x-2"
                  style={{ color: isActive ? p.accent : "var(--uts-ink)" }}
                >
                  {p.title}
                </h3>

                <p className="md:col-span-6 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-ink-secondary transition-opacity duration-300 md:opacity-75 md:group-hover:opacity-100">
                  {p.note}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
