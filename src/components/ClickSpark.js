"use client";

import { useEffect, useState } from "react";

// Ultra-subtle realistic water/glass ripple on click — zero gimmicky sparkles
export default function ClickSpark() {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    function onClick(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-2), { id, x: e.clientX, y: e.clientY }]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    }

    window.addEventListener("pointerdown", onClick, { passive: true });
    return () => window.removeEventListener("pointerdown", onClick);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{
            left: r.x,
            top: r.y,
          }}
          className="fixed -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full border border-ink/20 animate-spark-ring"
        />
      ))}
    </div>
  );
}
