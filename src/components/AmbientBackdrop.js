"use client";

export default function AmbientBackdrop() {
  // Pure static GPU-composited radial pastel mesh — 0ms per frame, ZERO SVG turbulence lag!
  return (
    <div
      id="uts-ambient-bg"
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none pastel-mesh-fixed"
    />
  );
}
