"use client";

const PHRASES = [
  "Crafted for clarity",
  "Quiet precision",
  "Built for speed",
  "Modern elegance",
  "Untitled Tech Solution",
];

// Pure compositor-only CSS marquee (translate3d) — zero JS on scroll, locked 120fps!
export default function VelocityMarquee() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-b border-ink/[0.08] py-4 sm:py-5 select-none bg-white/15"
    >
      <div className="animate-marquee flex items-center will-change-transform">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center shrink-0">
            {PHRASES.map((phrase, idx) => (
              <span
                key={`${copy}-${idx}`}
                className="inline-flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10 whitespace-nowrap"
              >
                <span
                  className={
                    idx % 2 === 1
                      ? "font-editorial italic text-2xl sm:text-3xl tracking-[-0.01em] text-[#5B54C7]/85"
                      : "text-lg sm:text-2xl font-medium tracking-[-0.025em] text-ink/80"
                  }
                >
                  {phrase}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-ink/20 shrink-0" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
