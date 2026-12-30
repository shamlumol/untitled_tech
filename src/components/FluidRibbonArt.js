"use client";

import { useEffect, useRef } from "react";

// Lightweight 60fps silk-ribbon canvas — zero CSS blur filters, zero scroll lag!
export default function FluidRibbonArt() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    let rect = { left: 0, top: 0, width: 1, height: 1 };
    let dpr = 1;
    let t = 0;
    let inView = true;
    let pageVisible = !document.hidden;
    let isDark = document.documentElement.classList.contains("dark");
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };

    function onThemeChanged(e) {
      isDark = Boolean(e.detail);
    }

    function updateRect() {
      rect = canvas.getBoundingClientRect();
    }

    function resize() {
      updateRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerMove(e) {
      pointer.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("uts:theme-changed", onThemeChanged);

    const lightRibbons = [
      {
        yBase: 0.44,
        amp: 0.14,
        freq: 1.55,
        speed: 0.00055,
        thickness: 0.14,
        c1: "rgba(178, 166, 255, 0.46)",
        c2: "rgba(232, 226, 255, 0.08)",
        stroke: "rgba(255, 255, 255, 0.72)",
        phase: 0,
      },
      {
        yBase: 0.52,
        amp: 0.11,
        freq: 1.9,
        speed: -0.00042,
        thickness: 0.12,
        c1: "rgba(255, 196, 178, 0.44)",
        c2: "rgba(255, 234, 226, 0.06)",
        stroke: "rgba(255, 255, 255, 0.65)",
        phase: 1.8,
      },
      {
        yBase: 0.60,
        amp: 0.12,
        freq: 1.35,
        speed: 0.00048,
        thickness: 0.13,
        c1: "rgba(148, 228, 208, 0.42)",
        c2: "rgba(222, 248, 241, 0.06)",
        stroke: "rgba(255, 255, 255, 0.68)",
        phase: 3.4,
      },
    ];

    const darkRibbons = [
      {
        yBase: 0.44,
        amp: 0.14,
        freq: 1.55,
        speed: 0.00055,
        thickness: 0.14,
        c1: "rgba(196, 190, 255, 0.11)",
        c2: "rgba(196, 190, 255, 0.01)",
        stroke: "rgba(255, 255, 255, 0.2)",
        phase: 0,
      },
      {
        yBase: 0.52,
        amp: 0.11,
        freq: 1.9,
        speed: -0.00042,
        thickness: 0.12,
        c1: "rgba(220, 228, 255, 0.08)",
        c2: "rgba(220, 228, 255, 0.01)",
        stroke: "rgba(255, 255, 255, 0.16)",
        phase: 1.8,
      },
      {
        yBase: 0.60,
        amp: 0.12,
        freq: 1.35,
        speed: 0.00048,
        thickness: 0.13,
        c1: "rgba(168, 210, 220, 0.08)",
        c2: "rgba(168, 210, 220, 0.01)",
        stroke: "rgba(255, 255, 255, 0.15)",
        phase: 3.4,
      },
    ];

    function drawRibbon(r) {
      const steps = width < 640 ? 22 : 36;
      const topPts = [];
      const botPts = [];

      const pullX = (pointer.x - 0.5) * 0.6;
      const pullY = (pointer.y - 0.5) * height * 0.16;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * width;
        const envelope = Math.sin(u * Math.PI);
        const wave =
          Math.sin(u * Math.PI * r.freq + t * r.speed * 100 + r.phase + pullX) *
            height *
            r.amp +
          Math.cos(u * Math.PI * 2.4 - t * r.speed * 65 + r.phase) *
            height *
            0.035;

        // Soft local cursor influence
        const dist = Math.abs(u - pointer.x);
        const focus = Math.max(0, 1 - dist * 2.2);
        const yCenter =
          height * r.yBase + wave * (0.6 + 0.4 * envelope) + pullY * focus;

        const halfThick =
          height * r.thickness * (0.35 + 0.65 * envelope) * 0.5;
        topPts.push({ x, y: yCenter - halfThick });
        botPts.push({ x, y: yCenter + halfThick });
      }

      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, r.c2);
      grad.addColorStop(0.5, r.c1);
      grad.addColorStop(1, r.c2);

      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      for (let i = botPts.length - 1; i >= 0; i--) {
        ctx.lineTo(botPts[i].x, botPts[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Delicate crystalline top rim highlight
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      ctx.strokeStyle = r.stroke;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function startLoop() {
      if (inView && pageVisible && rafId === null) {
        rafId = requestAnimationFrame(frame);
      }
    }

    function onVisibility() {
      pageVisible = !document.hidden;
      if (pageVisible) {
        startLoop();
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        inView = visible;
        if (visible) {
          updateRect();
          startLoop();
        } else if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    function frame() {
      rafId = null;
      if (!inView || !pageVisible) return;
      pointer.x += (pointer.tx - pointer.x) * 0.012;
      pointer.y += (pointer.ty - pointer.y) * 0.012;
      ctx.clearRect(0, 0, width, height);
      const activeRibbons = isDark ? darkRibbons : lightRibbons;
      for (const r of activeRibbons) {
        drawRibbon(r);
      }
      if (!prefersReduced) {
        t += 1;
        rafId = requestAnimationFrame(frame);
      }
    }

    startLoop();

    return () => {
      inView = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("uts:theme-changed", onThemeChanged);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
    />
  );
}
