"use client";

import { useEffect, useRef } from "react";

// Small sleek custom arrow (1:1 tip lock) + subtle shooting star following behind.
// Over clickable targets, morphs smoothly into a crisp mini glass ↗ action pointer.
export default function CustomCursor() {
  const arrowRef = useRef(null);
  const arrowPathRef = useRef(null);
  const arrowInnerRef = useRef(null);
  const badgeRef = useRef(null);
  const badgeIconRef = useRef(null);
  const starWrapRef = useRef(null);
  const starHeadRef = useRef(null);
  const starTailRef = useRef(null);

  useEffect(() => {
    const arrow = arrowRef.current;
    const arrowPath = arrowPathRef.current;
    const arrowInner = arrowInnerRef.current;
    const badge = badgeRef.current;
    const badgeIcon = badgeIconRef.current;
    const starWrap = starWrapRef.current;
    const starHead = starHeadRef.current;
    const starTail = starTailRef.current;
    if (
      !arrow ||
      !arrowPath ||
      !arrowInner ||
      !badge ||
      !badgeIcon ||
      !starWrap ||
      !starHead ||
      !starTail
    ) {
      return;
    }

    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.body.classList.add("uts-orbit-cursor");

    let rafId = null;
    let visible = false;
    let hovering = false;
    let onText = false;
    let pressed = false;
    let isDark = document.documentElement.classList.contains("dark");

    let tx = -100;
    let ty = -100;
    let sx = -100;
    let sy = -100;
    let tailAngle = -140;
    let tailLen = 36;

    function applyTheme() {
      if (isDark) {
        arrowPath.setAttribute("fill", "#FFFFFF");
        arrowPath.setAttribute("stroke", "rgba(11, 11, 17, 0.72)");
        arrowInner.setAttribute("fill", "#D6D9F5");
        arrow.style.filter = "drop-shadow(0 1px 4px rgba(0,0,0,0.65))";

        badge.style.backgroundColor = "rgba(255, 255, 255, 0.94)";
        badge.style.borderColor = "rgba(255, 255, 255, 1)";
        badge.style.color = "#0B0B11";
        badge.style.boxShadow =
          "0 6px 20px rgba(0, 0, 0, 0.42), 0 0 14px rgba(255, 255, 255, 0.28)";

        starHead.style.backgroundColor = "#FFFFFF";
        starHead.style.boxShadow =
          "0 0 8px rgba(255,255,255,0.95), 0 0 18px rgba(210,224,255,0.55)";
        starTail.style.background =
          "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(220,232,255,0.42) 34%, rgba(255,255,255,0) 100%)";
      } else {
        arrowPath.setAttribute("fill", "#181628");
        arrowPath.setAttribute("stroke", "rgba(255, 255, 255, 0.92)");
        arrowInner.setAttribute("fill", "#5B54C7");
        arrow.style.filter = "drop-shadow(0 2px 4px rgba(17,17,24,0.22))";

        badge.style.backgroundColor = "rgba(17, 17, 24, 0.92)";
        badge.style.borderColor = "rgba(255, 255, 255, 0.28)";
        badge.style.color = "#FFFFFF";
        badge.style.boxShadow = "0 6px 18px rgba(17, 17, 24, 0.26)";

        starHead.style.backgroundColor = "#5B54C7";
        starHead.style.boxShadow =
          "0 0 7px rgba(91,84,199,0.8), 0 0 14px rgba(142,134,255,0.45)";
        starTail.style.background =
          "linear-gradient(90deg, rgba(91,84,199,0.82) 0%, rgba(142,134,255,0.34) 38%, rgba(91,84,199,0) 100%)";
      }
    }

    function updateAppearance() {
      const show = visible && !onText;

      arrow.style.opacity = show && !hovering ? "1" : "0";
      badge.style.opacity = show && hovering ? "1" : "0";
      starWrap.style.opacity = show && !hovering ? "1" : "0";

      const pressScale = pressed ? 0.82 : 1;
      arrow.style.transform = `translate3d(${tx - 2}px, ${ty - 2}px, 0) scale(${
        hovering ? 0.5 : pressScale
      })`;
      badge.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${
        hovering ? pressScale : 0.45
      })`;
      badgeIcon.style.transform = pressed
        ? "translate(1.5px, -1.5px)"
        : "translate(0, 0)";
    }

    function tick() {
      rafId = null;
      const targetX = tx + 14;
      const targetY = ty + 14;
      const dx = targetX - sx;
      const dy = targetY - sy;
      const dist = Math.hypot(dx, dy);

      sx += dx * 0.16;
      sy += dy * 0.16;

      if (dist > 1.2) {
        const targetAngle = (Math.atan2(-dy, -dx) * 180) / Math.PI;
        let diff = targetAngle - tailAngle;
        while (diff > 180) diff -= 360;
        while (diff < -180) diff += 360;
        tailAngle += diff * 0.25;
        tailLen = Math.min(82, 34 + dist * 0.85);
      } else {
        tailLen += (34 - tailLen) * 0.14;
      }

      starWrap.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
      starTail.style.transform = `translateY(-50%) rotate(${tailAngle}deg) scaleX(${(
        tailLen / 56
      ).toFixed(2)})`;

      if (dist > 0.35 || Math.abs(tailLen - 34) > 0.5) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function schedule() {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    }

    function onMove(e) {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        sx = tx + 14;
        sy = ty + 14;
        starWrap.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
      }
      const tag = e.target?.tagName;
      onText = tag === "INPUT" || tag === "TEXTAREA";
      hovering = Boolean(
        e.target?.closest("a, button, [role='button'], summary, select")
      );
      updateAppearance();
      schedule();
    }

    function onDown() {
      pressed = true;
      updateAppearance();
    }

    function onUp() {
      pressed = false;
      updateAppearance();
    }

    function onLeave() {
      visible = false;
      hovering = false;
      onText = false;
      pressed = false;
      updateAppearance();
    }

    function onThemeChanged(e) {
      isDark = Boolean(e.detail);
      applyTheme();
      updateAppearance();
    }

    applyTheme();
    updateAppearance();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("uts:theme-changed", onThemeChanged);
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.body.classList.remove("uts-orbit-cursor");
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("uts:theme-changed", onThemeChanged);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      {/* Trailing GPU-composited shooting star smoothly following the arrow */}
      <div
        ref={starWrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[94] hidden md:block opacity-0 transition-opacity duration-150 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <span
          ref={starTailRef}
          className="absolute left-0 top-0 h-[2px] w-[56px] origin-left rounded-full will-change-transform"
          style={{ transform: "translateY(-50%) rotate(-140deg)" }}
        />
        <span
          ref={starHeadRef}
          className="absolute left-0 top-0 h-[6px] w-[6px] rounded-full will-change-transform"
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <span className="pointer-events-none absolute top-1/2 left-1/2 h-px w-[14px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-current to-transparent text-[#5B54C7]/75 dark:text-white/90" />
          <span className="pointer-events-none absolute top-1/2 left-1/2 h-[14px] w-px -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-transparent via-current to-transparent text-[#5B54C7]/75 dark:text-white/90" />
        </span>
      </div>

      {/* Crisp mini ↗ action pointer replacing the browser hand on clickable targets */}
      <div
        ref={badgeRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[96] hidden md:flex h-[28px] w-[28px] items-center justify-center rounded-full border opacity-0 transition-opacity duration-150 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(0.45)" }}
      >
        <svg
          ref={badgeIconRef}
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-150"
        >
          <path
            d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Small faceted geometric arrow pointer for normal areas (1:1 tip lock) */}
      <div
        ref={arrowRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[96] hidden md:block origin-[2px_2px] opacity-0 transition-opacity duration-100 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            ref={arrowPathRef}
            d="M3.5 2.8L20.6 10.6C21.6 11.05 21.5 12.5 20.45 12.8L13.3 14.85L10.2 21.45C9.75 22.42 8.32 22.25 8.1 21.2L3.5 2.8Z"
            fill="#FFFFFF"
            stroke="rgba(11, 11, 17, 0.72)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            ref={arrowInnerRef}
            d="M6.4 6.2L12.6 13.4L10.05 18.85L6.4 6.2Z"
            fill="#D6D9F5"
            opacity="0.7"
          />
        </svg>
      </div>
    </>
  );
}
