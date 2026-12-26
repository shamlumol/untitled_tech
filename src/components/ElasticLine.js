"use client";

import { useRef } from "react";

// Interactive physics guitar-string divider: bends toward cursor and snaps back elastically!
export default function ElasticLine({ className = "" }) {
  const pathRef = useRef(null);
  const progressRef = useRef(0);
  const xRef = useRef(0.5);
  const timeRef = useRef(Math.PI / 2);
  const rafRef = useRef(null);

  function setPath(progress, xRatio) {
    if (!pathRef.current) return;
    const width = 1000;
    const cx = xRatio * width;
    const cy = 24 + progress;
    pathRef.current.setAttribute(
      "d",
      `M 0 24 Q ${cx} ${cy}, ${width} 24`
    );
  }

  function animateOut() {
    const newProgress = progressRef.current * Math.sin(timeRef.current);
    timeRef.current += 0.22;
    setPath(newProgress, xRef.current);
    progressRef.current = progressRef.current * 0.92;

    if (Math.abs(progressRef.current) > 0.4) {
      rafRef.current = requestAnimationFrame(animateOut);
    } else {
      timeRef.current = Math.PI / 2;
      progressRef.current = 0;
      setPath(0, 0.5);
      cancelAnimationFrame(rafRef.current);
    }
  }

  function onEnter() {
    cancelAnimationFrame(rafRef.current);
  }

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    xRef.current = (e.clientX - rect.left) / rect.width;
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    progressRef.current = Math.max(-22, Math.min(22, offsetY * 1.4));
    setPath(progressRef.current, xRef.current);
  }

  function onLeave() {
    timeRef.current = Math.PI / 2;
    rafRef.current = requestAnimationFrame(animateOut);
  }

  return (
    <div
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`relative w-full h-12 flex items-center cursor-ns-resize select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        className="w-full h-12 overflow-visible text-ink/25"
      >
        <path
          ref={pathRef}
          d="M 0 24 Q 500 24, 1000 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
