"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Mail, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { siteConfig } from "@/data/site";

export function openFarewellScreen() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("uts:open-farewell"));
}

export default function FarewellOverlay() {
  const [open, setOpen] = useState(false);
  const lastDismissedRef = useRef(0);

  function close() {
    lastDismissedRef.current = Date.now();
    setOpen(false);
  }

  useEffect(() => {
    let armed = false;
    let interacted = false;

    const armTimer = setTimeout(() => {
      armed = true;
    }, 4000);

    function markInteracted() {
      interacted = true;
    }

    // Strict leave-only cursor sensor (desktop):
    // Fires ONLY when the visitor has already engaged with the site and moves the cursor out the top edge.
    function onMouseLeave(e) {
      if (!armed || !interacted) return;
      const sinceDismiss = Date.now() - lastDismissedRef.current;
      if (e.clientY <= 0 && !e.relatedTarget && sinceDismiss > 3000) {
        setOpen(true);
      }
    }

    function onKey(e) {
      if (e.key === "Escape") close();
    }

    window.addEventListener("scroll", markInteracted, { passive: true, once: true });
    window.addEventListener("pointerdown", markInteracted, { passive: true, once: true });
    document.addEventListener("mouseout", onMouseLeave);
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(armTimer);
      window.removeEventListener("scroll", markInteracted);
      window.removeEventListener("pointerdown", markInteracted);
      document.removeEventListener("mouseout", onMouseLeave);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="farewell-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={close}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-[#0B0B11]/82 backdrop-blur-md"
        >
          <motion.div
            key="farewell-panel"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[2.25rem] border border-white/[0.16] bg-[#111119]/92 text-white p-10 sm:p-14 text-center overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_32px_90px_-20px_rgba(0,0,0,0.65)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 55% at 50% 0%, rgba(142,134,255,0.2) 0%, transparent 72%)",
              }}
            />

            <button
              type="button"
              onClick={close}
              aria-label="Close thank you message"
              className="absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.06] text-white/70 hover:text-white hover:bg-white/[0.14] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative flex flex-col items-center">
              <Logo variant="full" size="lg" light />

              <div className="mt-7 h-px w-16 bg-white/20" />

              <h2 className="mt-7 font-editorial italic text-4xl sm:text-5xl leading-[1.08] text-white">
                Thank you for visiting.
              </h2>

              <p className="mt-4 max-w-sm text-[15px] leading-[1.68] text-white/65">
                Before you go — whenever you&apos;re ready to build something calm
                and enduring, we&apos;d love to hear from you.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3">
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 hover:bg-white hover:text-[#0B0B11] transition-all"
                >
                  <Instagram className="w-4 h-4" strokeWidth={1.7} />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 hover:bg-white hover:text-[#0B0B11] transition-all"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.7} />
                </a>
                <a
                  href={siteConfig.phoneHref}
                  aria-label="Phone"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 hover:bg-white hover:text-[#0B0B11] transition-all"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.7} />
                </a>
              </div>

              <button
                type="button"
                onClick={close}
                className="mt-8 rounded-full bg-white px-7 py-3 text-[13.5px] font-medium text-[#0B0B11] hover:bg-white/90 transition-colors"
              >
                Continue exploring
              </button>

              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-white/35">
                {siteConfig.location}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
