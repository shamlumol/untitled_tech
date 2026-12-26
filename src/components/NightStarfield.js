"use client";

import { useEffect, useRef } from "react";

// Photorealistic monochrome starfield with cursor parallax, silver constellation lines,
// tapering white cursor micro-trail & realistic shooting stars (zero color, 60fps!)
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

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId;
    let w = 0;
    let h = 0;
    let inView = false;
    const pointer = { x: -999, y: -999, nx: 0, ny: 0, tnx: 0, tny: 0, active: false };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = meteorFrequency === "sky" ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    function onMove(e) {
      const rect = canvas.getBoundingClientRect();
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

    // Realistic magnitude distribution in pure white / cool silver / warm ivory
    const stars = Array.from({ length: density }).map(() => {
      const roll = Math.random();
      const bright = roll > 0.9;
      const med = roll > 0.68;
      const depth = bright ? 1.0 : med ? 0.62 : 0.3;
      const temp =
        roll > 0.72
          ? "240, 244, 255"
          : roll < 0.22
          ? "255, 250, 240"
          : "255, 255, 255";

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
        color: temp,
        bright,
      };
    });

    // Delicate, realistic pure-white shooting stars
    const isSky = meteorFrequency === "sky";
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
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !inView) {
          inView = true;
          frame();
        } else {
          inView = visible;
        }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    function frame() {
      if (!inView) return;
      t += 0.016;
      pointer.nx += (pointer.tnx - pointer.nx) * 0.05;
      pointer.ny += (pointer.tny - pointer.ny) * 0.05;
      ctx.clearRect(0, 0, w, h);

      const linkRadius = 115;

      for (const s of stars) {
        // Subtle depth-of-field parallax following cursor
        const px = s.x * w - pointer.nx * 26 * s.depth;
        const py = s.y * h - pointer.ny * 18 * s.depth;

        const twinkle =
          0.62 +
          0.25 * Math.sin(t * s.speed + s.phase) +
          0.13 * Math.sin(t * s.speed * 2.7 + s.phase2);
        const alpha = Math.max(0.05, Math.min(1, s.base * twinkle));

        // Delicate silver constellation line linking near stars to cursor
        if (pointer.active && s.depth >= 0.55) {
          const dist = Math.hypot(px - pointer.x, py - pointer.y);
          if (dist < linkRadius) {
            const lineAlpha = (1 - dist / linkRadius) * 0.24;
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        if (s.bright) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, s.r * 5.2);
          halo.addColorStop(0, `rgba(${s.color}, ${alpha * 0.55})`);
          halo.addColorStop(0.35, `rgba(${s.color}, ${alpha * 0.14})`);
          halo.addColorStop(1, `rgba(${s.color}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, s.r * 5.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${s.color}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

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

        // Crisp glowing meteor head
        const headGlow = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 5.5);
        headGlow.addColorStop(0, `rgba(255, 255, 255, ${m.life * 0.95})`);
        headGlow.addColorStop(0.4, `rgba(240, 244, 255, ${m.life * 0.35})`);
        headGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (m.life <= 0) {
          meteors.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    frame();

    return () => {
      inView = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [density, meteorFrequency]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
