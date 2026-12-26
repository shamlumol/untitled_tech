"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

export function showToast(message) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("uts:toast", { detail: message }));
}

export default function ToastHost() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let timer;
    function onToast(e) {
      setToast({ id: Date.now(), text: e.detail });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2400);
    }
    window.addEventListener("uts:toast", onToast);
    return () => {
      window.removeEventListener("uts:toast", onToast);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] px-4"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="glass-plane flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-medium text-ink shadow-[0_18px_40px_-14px_rgba(32,24,64,0.28)] whitespace-nowrap"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white">
              <Check className="w-3 h-3" strokeWidth={2.5} />
            </span>
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
