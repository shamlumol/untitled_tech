"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";

let hasPlayedIntro = false;

export default function LoadingScreen({ onLogoInFlightChange }) {
  // "idle" | "loading" | "opening" | "done"
  const [phase, setPhase] = useState("idle");
  const counterRef = useRef(null);
  const [coords, setCoords] = useState(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    if (hasPlayedIntro) {
      setPhase("done");
      onLogoInFlightChange?.(false);
      return;
    }

    const measure = () => {
      const target = document.getElementById("navbar-logo-target");
      if (!target) return null;
      const r = target.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const startScale = vw < 640 ? 2.4 : vw < 1024 ? 3.2 : 3.9;
      return {
        top: r.top,
        left: r.left,
        width: r.width,
        height: r.height,
        dx: vw / 2 - (r.left + r.width / 2),
        dy: vh / 2 - (r.top + r.height / 2) - 24,
        startScale,
      };
    };

    window.scrollTo(0, 0);
    setCoords(measure());
    setPhase("loading");
    onLogoInFlightChange?.(true);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const duration = 650;
    const start = performance.now();
    let openTimer;
    let doneTimer;
    let rafId;
    let cancelled = false;
    const taglineUpper = siteConfig.tagline.toUpperCase();

    // Zero React re-renders: update counter DOM node directly via rAF
    const tick = () => {
      if (cancelled) return;
      const pct = Math.min(100, Math.round(((performance.now() - start) / duration) * 100));
      if (counterRef.current) {
        counterRef.current.textContent = `${String(pct).padStart(3, "0")} · ${taglineUpper}`;
      }
      if (pct >= 100) {
        hasPlayedIntro = true;
        openTimer = setTimeout(() => {
          if (cancelled) return;
          const fresh = measure();
          if (fresh) setCoords(fresh);
          setPhase("opening");

          doneTimer = setTimeout(() => {
            if (cancelled) return;
            document.body.style.overflow = prevOverflow;
            onLogoInFlightChange?.(false);
            setPhase("done");
          }, 1300);
        }, 40);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const failsafe = setTimeout(() => {
      if (cancelled) return;
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      onLogoInFlightChange?.(false);
      setPhase("done");
    }, 2800);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
      clearTimeout(failsafe);
      document.body.style.overflow = prevOverflow;
      onLogoInFlightChange?.(false);
    };
  }, [onLogoInFlightChange]);

  if (phase === "idle" || phase === "done" || !coords) return null;

  const isOpening = phase === "opening";

  return (
    <div
      aria-hidden={isOpening}
      className={`fixed inset-0 z-50 overflow-hidden ${
        isOpening ? "pointer-events-none" : ""
      }`}
    >
      {/* SILKY 120FPS SVG CIRCULAR IRIS MASK — zero giant box-shadow texture lag! */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid slice"
        className="fixed inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <mask id="uts-iris-mask">
            <rect width="100" height="100" fill="white" />
            <motion.circle
              cx="50"
              cy="50"
              r="76"
              fill="black"
              initial={{ scale: 0 }}
              animate={{ scale: isOpening ? 1 : 0 }}
              transition={{
                duration: 1.1,
                delay: isOpening ? 0.03 : 0,
                ease: [0.65, 0, 0.35, 1],
              }}
              style={{ transformOrigin: "50px 50px" }}
            />
          </mask>
        </defs>
        <rect
          width="100"
          height="100"
          fill="#0B0B11"
          mask="url(#uts-iris-mask)"
        />
        {/* Crisp thin silver optical aperture edge following the opening circle */}
        <motion.circle
          cx="50"
          cy="50"
          r="76"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="0.18"
          initial={{ scale: 0, opacity: 0 }}
          animate={
            isOpening
              ? { scale: 1, opacity: [0.9, 0.5, 0] }
              : { scale: 0, opacity: 0 }
          }
          transition={{
            duration: 1.1,
            delay: isOpening ? 0.03 : 0,
            ease: [0.65, 0, 0.35, 1],
          }}
          style={{ transformOrigin: "50px 50px" }}
        />
      </svg>

      {/* Smooth GPU-animated loading ring around the centered logo */}
      <motion.svg
        viewBox="0 0 360 360"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{
          opacity: isOpening ? 0 : 1,
          scale: isOpening ? 1.15 : 1,
        }}
        transition={{ duration: isOpening ? 0.35 : 0.45, ease: "easeOut" }}
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] -rotate-90 pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="180"
          cy="180"
          r="168"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        <motion.circle
          cx="180"
          cy="180"
          r="168"
          fill="none"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="1.35"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.65, ease: [0.42, 0, 0.2, 1] }}
        />
      </motion.svg>

      {/* Minimal tabular counter beneath ring */}
      <motion.p
        ref={counterRef}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? 8 : 0 }}
        transition={{ duration: isOpening ? 0.18 : 0.25 }}
        className="fixed inset-x-0 top-1/2 translate-y-[165px] sm:translate-y-[218px] text-center text-[11px] font-medium tabular-nums tracking-[0.28em] text-white/50 pointer-events-none"
      >
        000 · {siteConfig.tagline.toUpperCase()}
      </motion.p>

      {/* Giant official logo: white on obsidian iris → glides smoothly & slowly into Navbar */}
      <motion.div
        style={{
          position: "fixed",
          top: coords.top,
          left: coords.left,
          width: coords.width,
          height: coords.height,
          transformOrigin: "center center",
        }}
        initial={{
          x: coords.dx,
          y: coords.dy,
          scale: coords.startScale,
        }}
        animate={
          isOpening
            ? { x: 0, y: 0, scale: 1 }
            : { x: coords.dx, y: coords.dy, scale: coords.startScale }
        }
        transition={{
          duration: 1.15,
          delay: isOpening ? 0.08 : 0,
          ease: [0.42, 0, 0.2, 1],
        }}
        className="flex items-center justify-start pointer-events-none will-change-transform"
      >
        <div className="relative flex items-center">
          {isDark ? (
            <img
              src="/logo-full-white.png"
              alt="Untitled Tech Solutions"
              className="h-[46px] sm:h-[52px] w-auto object-contain select-none"
              draggable="false"
            />
          ) : (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: isOpening ? 1 : 0 }}
                transition={{ duration: 0.75, delay: isOpening ? 0.42 : 0 }}
              >
                <img
                  src="/logo-full-dark.png"
                  alt="Untitled Tech Solutions"
                  className="h-[46px] sm:h-[52px] w-auto object-contain select-none"
                  draggable="false"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: isOpening ? 0 : 1 }}
                transition={{ duration: 0.65, delay: isOpening ? 0.36 : 0 }}
                className="absolute inset-0 flex items-center"
              >
                <img
                  src="/logo-full-white.png"
                  alt=""
                  className="h-[46px] sm:h-[52px] w-auto object-contain select-none"
                  draggable="false"
                />
              </motion.div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
