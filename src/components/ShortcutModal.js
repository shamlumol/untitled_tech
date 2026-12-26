"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Keyboard, X } from "lucide-react";

const SHORTCUTS = [
  { keys: ["⌘", "K"], label: "Open quick command palette" },
  { keys: ["1–5"], label: "Jump directly to a product panel" },
  { keys: ["←", "→"], label: "Cycle through Product Display" },
  { keys: ["D"], label: "Toggle Iris / Dark starry theme" },
  { keys: ["C"], label: "Open side-by-side product compare" },
  { keys: ["S"], label: "Toggle subtle glass chime sounds" },
  { keys: ["T"], label: "Smooth scroll back to top" },
  { keys: ["?"], label: "Show or hide this shortcut map" },
  { keys: ["ESC"], label: "Close any open panel or drawer" },
];

export default function ShortcutModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey) {
        return;
      }

      if (e.key === "?") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      } else if (e.key.toLowerCase() === "t") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="shortcut-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[65] flex items-center justify-center px-4 bg-[#111118]/28 backdrop-blur-sm"
        >
          <motion.div
            key="shortcut-card"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-white/80 bg-white/88 backdrop-blur-2xl p-7 shadow-[0_32px_80px_-20px_rgba(17,17,24,0.35)]"
          >
            <div className="flex items-center justify-between pb-5 border-b border-ink/[0.08]">
              <div className="flex items-center gap-2.5 text-ink">
                <Keyboard className="w-4 h-4 text-[#5B54C7]" />
                <h3 className="text-[15px] font-semibold">Keyboard Shortcuts</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close shortcuts"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/[0.1] bg-white/60 text-ink hover:bg-white transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <ul className="mt-4 divide-y divide-ink/[0.06]">
              {SHORTCUTS.map((s) => (
                <li
                  key={s.label}
                  className="py-3 flex items-center justify-between gap-4 text-[13.5px]"
                >
                  <span className="text-ink-secondary">{s.label}</span>
                  <span className="flex items-center gap-1 shrink-0">
                    {s.keys.map((k) => (
                      <kbd
                        key={k}
                        className="inline-flex min-w-[26px] items-center justify-center rounded-md border border-ink/[0.14] bg-white/75 px-1.5 py-0.5 text-[11px] font-semibold text-ink shadow-[0_1px_0_rgba(17,17,24,0.08)]"
                      >
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-center text-[11.5px] text-ink-muted">
              Click anywhere on the page for pastel micro-sparks
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
