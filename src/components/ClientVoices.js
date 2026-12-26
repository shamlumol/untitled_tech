"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const VOICES = [
  {
    quote:
      "The first piece of business software our team actually enjoys leaving open all day. Calm, fast, and unmistakably refined.",
    author: "Elena Vance",
    role: "Founder, Maison Nord",
    accent: "#5B54C7",
  },
  {
    quote:
      "We replaced four noisy dashboards in a single afternoon. Everything shares one quiet rhythm and never gets in the way.",
    author: "Marcus Cole",
    role: "Operations, Atelier Foundry",
    accent: "#C8624D",
  },
  {
    quote:
      "Our checkout and client notes finally feel like an extension of our studio — effortless for staff, invisible to guests.",
    author: "Priya Nair",
    role: "Director, Studio Kō",
    accent: "#1F7A6D",
  },
];

export default function ClientVoices() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const prev = useCallback(() => {
    setIdx((i) => (i - 1 + VOICES.length) % VOICES.length);
  }, []);

  const next = useCallback(() => {
    setIdx((i) => (i + 1) % VOICES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % VOICES.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused]);

  const current = VOICES[idx];

  return (
    <section
      aria-label="Client reflections"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full border-b border-ink/[0.08] py-14 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="glass-plane relative rounded-[1.75rem] sm:rounded-[2rem] px-5 sm:px-14 py-8 sm:py-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-12 right-12 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between gap-4 pb-8 border-b border-white/55"
          >
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-muted">
              <motion.span
                key={idx}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: current.accent }}
              />
              Client Reflections · 0{idx + 1} / 0{VOICES.length}
            </span>
            <div className="flex items-center gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={prev}
                aria-label="Previous quote"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/75 bg-white/30 text-ink hover:bg-white/60 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={next}
                aria-label="Next quote"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/75 bg-white/30 text-ink hover:bg-white/60 transition-colors"
              >
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </motion.button>
            </div>
          </motion.div>

          <div className="pt-8 sm:pt-10 min-h-[160px] sm:min-h-[190px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.author}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl font-editorial italic text-[1.65rem] sm:text-5xl leading-[1.2] sm:leading-[1.16] tracking-[-0.01em] text-ink"
              >
                “{current.quote}”
              </motion.blockquote>
            </AnimatePresence>

            {/* Author progress selector row */}
            <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
              {VOICES.map((v, i) => {
                const active = i === idx;
                return (
                  <button
                    key={v.author}
                    type="button"
                    onClick={() => setIdx(i)}
                    className="group text-left pt-4 relative"
                  >
                    <span className="absolute top-0 left-0 right-0 h-[1.5px] bg-ink/[0.1] overflow-hidden">
                      {active && (
                        <motion.span
                          key={`${idx}-${paused}`}
                          initial={{ scaleX: paused ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused ? 0.2 : 6,
                            ease: "linear",
                          }}
                          style={{ backgroundColor: v.accent }}
                          className="block h-full w-full origin-left"
                        />
                      )}
                    </span>
                    <p
                      className={`text-[14px] font-semibold transition-colors ${
                        active ? "text-ink" : "text-ink-muted group-hover:text-ink"
                      }`}
                    >
                      {v.author}
                    </p>
                    <p className="mt-0.5 text-[12px] text-ink-muted">
                      {v.role}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
