"use client";

import { useEffect, useState } from "react";

const COLORS = [
  "#8E86FF",
  "#F29682",
  "#5CC9AE",
  "#6FA8F5",
  "#F3B0D4",
  "#F7CF79",
];

export function triggerConfetti() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("uts:confetti"));
}

export default function ConfettiHost() {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    let timer;
    function onConfetti() {
      const batch = Array.from({ length: 36 }).map((_, i) => ({
        id: `${Date.now()}-${i}`,
        left: 10 + Math.random() * 80,
        delay: Math.random() * 0.25,
        duration: 1.5 + Math.random() * 0.9,
        drift: (Math.random() - 0.5) * 180,
        rotate: (Math.random() - 0.5) * 540,
        size: 6 + Math.random() * 7,
        color: COLORS[i % COLORS.length],
        round: i % 3 === 0,
      }));
      setPieces(batch);
      clearTimeout(timer);
      timer = setTimeout(() => setPieces([]), 2600);
    }
    window.addEventListener("uts:confetti", onConfetti);
    return () => {
      window.removeEventListener("uts:confetti", onConfetti);
      clearTimeout(timer);
    };
  }, []);

  if (!pieces.length) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${p.left}%`,
            top: "-16px",
            width: `${p.size}px`,
            height: `${p.round ? p.size : p.size * 0.65}px`,
            backgroundColor: p.color,
            borderRadius: p.round ? "9999px" : "2px",
            "--c-drift": `${p.drift}px`,
            "--c-rot": `${p.rotate}deg`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
          className="absolute animate-confetti-fall"
        />
      ))}
    </div>
  );
}
