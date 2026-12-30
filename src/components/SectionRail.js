"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SECTIONS = [
  { id: "top", num: "01", label: "Hero" },
  { id: "products", num: "02", label: "Suite" },
  { id: "story", num: "03", label: "Story" },
  { id: "contact", num: "04", label: "Contact" },
];

export default function SectionRail() {
  const [active, setActive] = useState("top");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    const onTheme = (e) => setDark(Boolean(e.detail));
    window.addEventListener("uts:theme-changed", onTheme);
    return () => window.removeEventListener("uts:theme-changed", onTheme);
  }, []);

  useEffect(() => {
    const targets = [...SECTIONS]
      .reverse()
      .filter((s) => s.id !== "top")
      .map((s) => ({ id: s.id, el: document.getElementById(s.id) }))
      .filter((item) => item.el);

    let rafPending = false;
    let lastActive = "top";

    const compute = () => {
      rafPending = false;
      let next = "top";
      if (window.scrollY >= 260) {
        const mid = window.innerHeight * 0.45;
        for (const item of targets) {
          if (item.el.getBoundingClientRect().top <= mid) {
            next = item.id;
            break;
          }
        }
      }
      if (next !== lastActive) {
        lastActive = next;
        setActive(next);
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function jumpTo(id) {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav
      aria-label="Section index"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5"
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => jumpTo(s.id)}
            className="group flex items-center gap-2 py-0.5"
            aria-label={`Jump to ${s.label}`}
          >
            <span
              className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium tracking-[0.1em] uppercase transition-all duration-200 ${
                isActive
                  ? "opacity-100 translate-x-0 text-ink bg-white/60 border border-white/80"
                  : "opacity-0 translate-x-1 text-ink-muted group-hover:opacity-100 group-hover:translate-x-0 bg-white/45 border border-white/60"
              }`}
            >
              {s.num} {s.label}
            </span>
            <span className="relative flex h-3 w-3 items-center justify-center">
              <motion.span
                animate={{
                  scale: isActive ? 1 : 0.65,
                  backgroundColor: isActive
                    ? dark
                      ? "#FFFFFF"
                      : "#5B54C7"
                    : dark
                    ? "rgba(255,255,255,0.28)"
                    : "rgba(17,17,24,0.22)",
                }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                className="h-2 w-2 rounded-full"
              />
            </span>
          </button>
        );
      })}
    </nav>
  );
}
