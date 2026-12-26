"use client";

import { useEffect } from "react";

let soundEnabled = true;
let audioCtx = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playChime(freq = 640, duration = 0.14) {
  if (!soundEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration + 0.02);
  } catch {
    // Ignore audio errors silently
  }
}

// Headless sound engine — chimes always enabled with no visible toggle button
export default function SoundController() {
  useEffect(() => {
    function onPointerDown(e) {
      if (!soundEnabled) return;
      const target = e.target?.closest("a, button");
      if (target) {
        playChime(660, 0.11);
      } else {
        playChime(440, 0.09);
      }
    }

    function onToggle() {
      soundEnabled = !soundEnabled;
    }

    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey) return;
      if (e.key.toLowerCase() === "s") {
        onToggle();
      }
    }

    window.addEventListener("uts:toggle-sound", onToggle);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("uts:toggle-sound", onToggle);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return null;
}
