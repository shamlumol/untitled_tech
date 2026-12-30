"use client";

const CLIENTS = [
  { name: "Luxurlivé", file: "luxurlive", size: "h-6 sm:h-8" },
  { name: "Kryon", file: "kryon", size: "h-10 sm:h-12" },
  { name: "Finomis Investmart", file: "finomis", size: "h-8 sm:h-10" },
  { name: "BeSafe", file: "besafe", size: "h-11 sm:h-14" },
  { name: "Imagined by KP", file: "kp", size: "h-6 sm:h-8" },
  { name: "Tinytoes Newborn Click", file: "tinytoes", size: "h-9 sm:h-11" },
  { name: "Bexon Interiors", file: "bexon", size: "h-8 sm:h-10" },
  { name: "Forever Structures", file: "forever", size: "h-7 sm:h-9" },
];

// Ultra-slim pure compositor-only CSS marquee (translate3d) — locked 120fps!
export default function VelocityMarquee() {
  return (
    <section
      aria-label="Our clients"
      className="relative w-full overflow-hidden border-b border-ink/[0.08] py-4 sm:py-5 select-none bg-white/15"
    >
      <div className="mx-auto flex w-full max-w-[1520px] items-center px-5 sm:px-8 lg:px-12">
        <span className="hidden sm:inline-flex shrink-0 items-center pr-6 mr-2 border-r border-ink/[0.12] text-[10px] font-medium uppercase tracking-[0.24em] text-ink-muted whitespace-nowrap">
          Our Clients
        </span>

        <div
          className="relative flex-1 min-w-0 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          }}
        >
          <div className="animate-marquee flex items-center will-change-transform">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex items-center shrink-0"
              >
                {CLIENTS.map((client) => (
                  <div
                    key={`${copy}-${client.file}`}
                    className="shrink-0 px-6 sm:px-9 lg:px-11 flex items-center justify-center"
                  >
                    <img
                      src={`/clients/${client.file}-dark.png`}
                      alt={copy === 0 ? client.name : ""}
                      decoding="async"
                      draggable="false"
                      className={`hidden dark:block ${client.size} w-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-200 select-none`}
                    />
                    <img
                      src={`/clients/${client.file}-light.png`}
                      alt={copy === 0 ? client.name : ""}
                      decoding="async"
                      draggable="false"
                      className={`block dark:hidden ${client.size} w-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-200 select-none`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
