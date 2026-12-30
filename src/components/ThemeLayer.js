"use client";

import { useEffect, useState } from "react";
import NightStarfield from "./NightStarfield";

// Manages persistent Light / Dark theme AND renders the full-website monochrome
// starfield + shooting stars across the ENTIRE viewport when Dark Mode is enabled!
export function toggleTheme() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("uts:toggle-theme"));
}

export default function ThemeLayer() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const saved = window.localStorage.getItem("uts_theme");
    const isDark = saved !== "light";
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    window.dispatchEvent(new CustomEvent("uts:theme-changed", { detail: isDark }));

    function onToggle() {
      setDark((prev) => {
        const next = !prev;
        document.documentElement.classList.toggle("dark", next);
        window.localStorage.setItem("uts_theme", next ? "dark" : "light");
        window.dispatchEvent(new CustomEvent("uts:theme-changed", { detail: next }));
        window.dispatchEvent(new CustomEvent("uts:theme-toggled", { detail: next }));
        return next;
      });
    }

    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey) return;
      if (e.key.toLowerCase() === "d") {
        onToggle();
      }
    }

    window.addEventListener("uts:toggle-theme", onToggle);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("uts:toggle-theme", onToggle);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  if (!dark) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-[5] pointer-events-none overflow-hidden"
      style={{ contain: "strict", transform: "translateZ(0)" }}
    >
      <NightStarfield density={150} meteorFrequency="sky" />
    </div>
  );
}
