"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import NightStarfield from "./NightStarfield";

// Pure GPU CSS radial-mask spotlight revealing prismatic text under the cursor!
export default function SpotlightStatement() {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  function handleLeave() {
    setPos((p) => ({ ...p, active: false }));
  }

  return (
    <section
      ref={ref}
      data-nav-theme="dark"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full overflow-hidden bg-[#0E0E15] text-white border-t border-white/[0.08] py-24 sm:py-32 select-none"
    >
      {/* Photorealistic monochrome astronomical starfield + occasional shooting star */}
      <NightStarfield density={150} />
      {/* Subtle moving pastel glow underneath */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: pos.active ? 1 : 0.35,
          background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(142,134,255,0.22), rgba(242,150,130,0.12) 45%, transparent 72%)`,
        }}
      />

      <div className="relative mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-white/45 mb-6">
          Move your cursor across the darkness
        </p>

        {/* Dual-layer masked text reveal — clean, refined, zero gimmicky glints */}
        <div className="relative px-4 sm:px-8">
          {/* Base dim ghost layer */}
          <h2 className="text-[3rem] sm:text-7xl lg:text-[6.2rem] xl:text-[7.2rem] font-medium tracking-[-0.042em] leading-[0.98] text-white/[0.16]">
            Build something
            <br />
            <span className="font-editorial italic font-normal text-[1.1em]">
              unforgettable.
            </span>
          </h2>

          {/* Prismatic illuminated layer revealed directly through cursor spotlight mask */}
          <h2
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-[3rem] sm:text-7xl lg:text-[6.2rem] xl:text-[7.2rem] font-medium tracking-[-0.042em] leading-[0.98] bg-clip-text text-transparent transition-opacity duration-300"
            style={{
              opacity: pos.active ? 1 : 0.65,
              backgroundImage:
                "linear-gradient(100deg, #FFFFFF 0%, #B8B1FF 38%, #FFC2B0 70%, #8FE8D1 100%)",
              maskImage: `radial-gradient(circle 220px at ${pos.x}% ${pos.y}%, black 0%, rgba(0,0,0,0.5) 55%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(circle 220px at ${pos.x}% ${pos.y}%, black 0%, rgba(0,0,0,0.5) 55%, transparent 100%)`,
            }}
          >
            Build something
            <br />
            <span className="font-editorial italic font-normal text-[1.1em]">
              unforgettable.
            </span>
          </h2>
        </div>

        <Link
          href="#contact"
          className="mt-12 group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-7 py-3.5 text-[14px] font-medium text-white backdrop-blur-md transition-all hover:bg-white hover:text-ink"
        >
          <span>Start a conversation</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </section>
  );
}
