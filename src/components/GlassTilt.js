"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function GlassTilt({
  children,
  className = "",
  maxTilt = 4.5,
}) {
  const ref = useRef(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const springX = useSpring(rotX, { stiffness: 220, damping: 22 });
  const springY = useSpring(rotY, { stiffness: 220, damping: 22 });

  function handleMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rotX.set((0.5 - py) * maxTilt * 2);
    rotY.set((px - 0.5) * maxTilt * 2);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  }

  function handleLeave() {
    rotX.set(0);
    rotY.set(0);
    setGlare((g) => ({ ...g, opacity: 0 }));
  }

  return (
    <div style={{ perspective: "1000px" }} className={className}>
      <motion.div
        ref={ref}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative h-full w-full"
      >
        {children}
        {/* Interactive prismatic light glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle 220px at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.42), rgba(162,154,255,0.12) 45%, transparent 72%)`,
          }}
        />
      </motion.div>
    </div>
  );
}
