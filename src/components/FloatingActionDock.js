"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { motion, useScroll } from "framer-motion";
import { showToast } from "./ToastHost";
import SoundController from "./SoundController";
import { toggleTheme } from "./ThemeLayer";

export default function FloatingActionDock() {
  const [showTop, setShowTop] = useState(false);
  const [dark, setDark] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    function onThemeChanged(e) {
      setDark(Boolean(e.detail));
    }
    function onThemeToggled(e) {
      showToast(e.detail ? "Dark starry theme enabled" : "Iris theme enabled");
    }
    window.addEventListener("uts:theme-changed", onThemeChanged);
    window.addEventListener("uts:theme-toggled", onThemeToggled);
    return () => {
      window.removeEventListener("uts:theme-changed", onThemeChanged);
      window.removeEventListener("uts:theme-toggled", onThemeToggled);
    };
  }, []);

  useEffect(() => {
    let shown = false;
    function onScroll() {
      const next = window.scrollY > 420;
      if (next !== shown) {
        shown = next;
        setShowTop(next);
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
      <SoundController />

      {/* Iris / Dark Starry Theme toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={dark ? "Switch to Iris theme" : "Switch to dark starry theme"}
        title={dark ? "Iris theme (D)" : "Dark starry theme (D)"}
        className="glass-plane flex h-9 w-9 items-center justify-center rounded-full text-ink transition-transform hover:scale-105"
      >
        {dark ? (
          <Sun className="w-4 h-4 text-[#FFE2A8]" strokeWidth={1.85} />
        ) : (
          <Moon className="w-4 h-4 text-ink" strokeWidth={1.85} />
        )}
      </button>

      {showTop && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="glass-plane relative flex h-9 w-9 items-center justify-center rounded-full text-ink transition-transform hover:scale-105"
        >
          <svg
            viewBox="0 0 36 36"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={dark ? "rgba(255,255,255,0.16)" : "rgba(17,17,24,0.1)"}
              strokeWidth="2"
            />
            <motion.circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke={dark ? "#FFFFFF" : "#5B54C7"}
              strokeWidth="2"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp className="relative z-10 w-3.5 h-3.5" strokeWidth={2} />
        </motion.button>
      )}
    </div>
  );
}
