"use client";

import { useEffect, useRef } from "react";

// High-FPS monochrome starfield with cached glow sprites, zero per-frame layout reads,
// squared-distance constellation lines, and visibility pausing for silky scrolling.
export default function NightStarfield({ density = 120, meteorFrequency = "ambient" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let rafId = null;
    let w = 0;
    let h = 0;
    let rect = { left: 0, top: 0, right: 0, bottom: 0 };
    let inView = false;
    let pageVisible = !document.hidden;
    const isSky = meteorFrequency === "sky";
    const pointer = { x: -999, y: -999, nx: 0, ny: 0, tnx: 0, tny: 0, active: false };

    // Pre-render soft radial glow sprite once (eliminates ~1,000+ gradient allocations/sec)
    const starSprite = document.createElement("canvas");
    starSprite.width = 64;
    starSprite.height = 64;
    const sCtx = starSprite.getContext("2d");
    if (sCtx) {
      const g = sCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      g.addColorStop(0.18, "rgba(245, 248, 255, 0.52)");
      g.addColorStop(0.45, "rgba(235, 240, 255, 0.14)");
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      sCtx.fillStyle = g;
      sCtx.fillRect(0, 0, 64, 64);
    }

    function updateRect() {
      rect = canvas.getBoundingClientRect();
    }

    function resize() {
      updateRect();
      const dpr = isSky ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("resize", updateRect, { passive: true });
    if (!isSky) {
      window.addEventListener("scroll", updateRect, { passive: true });
    }

    function onMove(e) {
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      if (!inside) {
        pointer.active = false;
        pointer.tnx = 0;
        pointer.tny = 0;
        return;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.active = true;
      pointer.x = x;
      pointer.y = y;
      pointer.tnx = x / w - 0.5;
      pointer.tny = y / h - 0.5;
    }

    function onLeave() {
      pointer.active = false;
      pointer.tnx = 0;
      pointer.tny = 0;
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    // Trim star count automatically on mobile for buttery 60fps scrolling
    const effectiveDensity = window.innerWidth < 768 ? Math.min(density, 75) : density;

    const stars = Array.from({ length: effectiveDensity }).map(() => {
      const roll = Math.random();
      const bright = roll > 0.9;
      const med = roll > 0.68;
      const depth = bright ? 1.0 : med ? 0.62 : 0.3;
      const color =
        roll > 0.72
          ? "rgb(240, 244, 255)"
          : roll < 0.22
          ? "rgb(255, 250, 240)"
          : "rgb(255, 255, 255)";

      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        r: bright
          ? 1.35 + Math.random() * 0.55
          : med
          ? 0.85 + Math.random() * 0.35
          : 0.45 + Math.random() * 0.35,
        base: bright
          ? 0.84 + Math.random() * 0.16
          : med
          ? 0.46 + Math.random() * 0.28
          : 0.18 + Math.random() * 0.25,
        speed: 0.4 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        phase2: Math.random() * Math.PI * 2,
        color,
        bright,
      };
    });

    const maxMeteors = isSky ? 3 : 1;
    const meteors = [];
    let nextMeteor = isSky ? 42 : 180;

    function spawnMeteor() {
      const startX = w * (isSky ? 0.05 + Math.random() * 0.85 : 0.15 + Math.random() * 0.65);
      const startY = h * (isSky ? -0.02 + Math.random() * 0.55 : 0.05 + Math.random() * 0.35);
      const angle = Math.PI * (0.15 + Math.random() * 0.16);
      const speed = isSky ? 8.5 + Math.random() * 5.5 : 7 + Math.random() * 4;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: isSky ? 110 + Math.random() * 90 : 75 + Math.random() * 55,
        life: 1,
        decay: isSky ? 0.013 + Math.random() * 0.006 : 0.018 + Math.random() * 0.008,
        width: isSky ? 1.45 : 1.25,
      });
    }

    let t = 0;
    const linkRadius = 112;
    const linkRadiusSq = linkRadius * linkRadius;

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
        const visible = entries[0]?.isIntersecting ?? false;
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

      t += 0.016;
      pointer.nx += (pointer.tnx - pointer.nx) * 0.05;
      pointer.ny += (pointer.tny - pointer.ny) * 0.05;
      ctx.clearRect(0, 0, w, h);

      // Draw constellation links in a clean batch
      if (pointer.active) {
        ctx.lineWidth = 0.65;
        for (const s of stars) {
          if (s.depth < 0.55) continue;
          const px = s.x * w - pointer.nx * 24 * s.depth;
          const py = s.y * h - pointer.ny * 16 * s.depth;
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkRadiusSq) {
            const dist = Math.sqrt(distSq);
            ctx.globalAlpha = (1 - dist / linkRadius) * 0.24;
            ctx.strokeStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw stars using pre-rendered glow sprite for bright stars
      for (const s of stars) {
        const px = s.x * w - pointer.nx * 24 * s.depth;
        const py = s.y * h - pointer.ny * 16 * s.depth;
        const twinkle =
          0.62 +
          0.25 * Math.sin(t * s.speed + s.phase) +
          0.13 * Math.sin(t * s.speed * 2.7 + s.phase2);
        const alpha = Math.max(0.05, Math.min(1, s.base * twinkle));

        if (s.bright) {
          const size = s.r * 10.4;
          ctx.globalAlpha = alpha * 0.62;
          ctx.drawImage(starSprite, px - size * 0.5, py - size * 0.5, size, size);
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      // Pure-white realistic shooting stars
      nextMeteor -= 1;
      if (meteors.length < maxMeteors && nextMeteor <= 0) {
        spawnMeteor();
        nextMeteor = isSky
          ? 85 + Math.floor(Math.random() * 110)
          : 340 + Math.floor(Math.random() * 280);
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;

        if (m.life <= 0) {
          meteors.splice(i, 1);
          continue;
        }

        const norm = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / norm) * m.len;
        const ty = m.y - (m.vy / norm) * m.len;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(255, 255, 255, ${m.life * 0.98})`);
        grad.addColorStop(0.22, `rgba(240, 244, 255, ${m.life * 0.5})`);
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        // Reuse cached glow sprite for meteor head
        ctx.globalAlpha = m.life * 0.95;
        ctx.drawImage(starSprite, m.x - 9, m.y - 9, 18, 18);
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(frame);
    }

    startLoop();

    return () => {
      inView = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("resize", updateRect);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, meteorFrequency]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
    />
  );
}
