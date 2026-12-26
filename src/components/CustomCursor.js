"use client";

import { useEffect, useRef } from "react";

// Signature brand cursor: bold glowing U monogram inside a tilted GPU Saturn-ring orbit
// with a bright orbiting satellite dot that tilts upright into a focus reticle on hover.
export default function CustomCursor() {
  const coreRef = useRef(null);
  const orbitWrapRef = useRef(null);
  const orbitRef = useRef(null);
  const ticksRef = useRef(null);
  const satRef = useRef(null);

  useEffect(() => {
    const core = coreRef.current;
    const orbitWrap = orbitWrapRef.current;
    const orbit = orbitRef.current;
    const ticks = ticksRef.current;
    const sat = satRef.current;
    if (!core || !orbitWrap || !orbit || !ticks || !sat) return;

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
    let cx = -100;
    let cy = -100;

    function updateAppearance() {
      const show = visible && !onText;
      core.style.opacity = show ? "1" : "0";
      orbitWrap.style.opacity = show ? "1" : "0";

      orbit.style.borderColor = isDark
        ? hovering
          ? "rgba(255, 255, 255, 0.98)"
          : "rgba(255, 255, 255, 0.82)"
        : hovering
        ? "rgba(72, 66, 168, 0.98)"
        : "rgba(45, 40, 120, 0.8)";

      orbit.style.boxShadow = isDark
        ? hovering
          ? "0 0 18px rgba(255, 255, 255, 0.42), inset 0 0 8px rgba(255, 255, 255, 0.16)"
          : "0 0 12px rgba(255, 255, 255, 0.28)"
        : hovering
        ? "0 0 14px rgba(91, 84, 199, 0.32)"
        : "0 0 8px rgba(91, 84, 199, 0.16)";

      core.style.color = isDark ? "#FFFFFF" : "#2D277A";
      core.style.textShadow = isDark
        ? "0 0 12px rgba(255, 255, 255, 0.95), 0 0 22px rgba(210, 224, 255, 0.55)"
        : "0 0 10px rgba(91, 84, 199, 0.4)";

      sat.style.backgroundColor = isDark ? "#FFFFFF" : "#5B54C7";
      sat.style.boxShadow = isDark
        ? "0 0 12px rgba(255, 255, 255, 1)"
        : "0 0 9px rgba(91, 84, 199, 0.9)";

      const pressScale = pressed ? 0.82 : 1;
      if (hovering) {
        orbit.style.transform = `translate(-50%, -50%) rotate(0deg) scaleY(1) scale(${
          1.14 * pressScale
        })`;
        core.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${
          1.22 * pressScale
        })`;
        ticks.style.opacity = "1";
      } else {
        orbit.style.transform = `translate(-50%, -50%) rotate(-28deg) scaleY(0.68) scale(${pressScale})`;
        core.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%) scale(${pressScale})`;
        ticks.style.opacity = "0";
      }
    }

    function tick() {
      rafId = null;
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * 0.28;
      cy += dy * 0.28;
      orbitWrap.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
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
        cx = tx;
        cy = ty;
        orbitWrap.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      }
      const tag = e.target?.tagName;
      onText = tag === "INPUT" || tag === "TEXTAREA";
      hovering = Boolean(e.target?.closest("a, button, [role='button']"));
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
      updateAppearance();
    }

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
      {/* Exact 1:1 glowing U monogram — replaces OS arrow */}
      <div
        ref={coreRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[96] hidden md:flex items-center justify-center font-bold text-[26px] leading-none tracking-tight select-none opacity-0 transition-opacity duration-100 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0) translate(-50%, -50%)" }}
      >
        U
      </div>

      {/* Compact Saturn-ring orbit smaller than the U, following smoothly behind */}
      <div
        ref={orbitWrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[95] hidden md:block opacity-0 transition-opacity duration-150 will-change-transform"
        style={{ transform: "translate3d(-100px, -100px, 0)" }}
      >
        <div
          ref={orbitRef}
          className="absolute left-0 top-0 h-[52px] w-[52px] rounded-full border-[1.5px] transition-[transform,border-color,box-shadow] duration-250 ease-out will-change-transform"
          style={{
            transform: "translate(-50%, -50%) rotate(-28deg) scaleY(0.68)",
          }}
        >
          {/* Prominent bigger orbiting dot riding completely outside the U */}
          <span className="absolute inset-0 animate-cursor-orbit">
            <span
              ref={satRef}
              className="absolute -top-[4px] left-1/2 -translate-x-1/2 h-[8px] w-[8px] rounded-full"
            />
          </span>
        </div>

        {/* Crisp cardinal precision ticks on link/button hover */}
        <div
          ref={ticksRef}
          className="pointer-events-none absolute left-0 top-0 h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 opacity-0 transition-opacity duration-200"
        >
          <span className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-[1.5px] rounded-full bg-current text-ink/80" />
          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-2 w-[1.5px] rounded-full bg-current text-ink/80" />
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-[1.5px] w-2 rounded-full bg-current text-ink/80" />
          <span className="absolute right-0 top-1/2 -translate-y-1/2 h-[1.5px] w-2 rounded-full bg-current text-ink/80" />
        </div>
      </div>
    </>
  );
}
