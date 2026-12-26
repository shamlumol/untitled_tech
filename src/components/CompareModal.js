"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { products } from "@/data/products";
import ProductIcon from "./IconBadge";

export default function CompareModal({ open, onClose }) {
  const [selected, setSelected] = useState(["shopcast", "crm", "pos"]);

  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function toggleProduct(slug) {
    setSelected((prev) => {
      if (prev.includes(slug)) {
        return prev.length > 2 ? prev.filter((s) => s !== slug) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  }

  const chosen = products.filter((p) => selected.includes(p.slug));

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="compare-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[62] flex items-center justify-center p-4 bg-[#111118]/30 backdrop-blur-sm"
        >
          <motion.div
            key="compare-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[86vh] overflow-y-auto rounded-[2rem] border border-white/80 bg-white/90 backdrop-blur-2xl p-6 sm:p-9 shadow-[0_32px_80px_-20px_rgba(17,17,24,0.35)]"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-ink/[0.08]">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  Interactive Comparison
                </p>
                <h3 className="mt-1.5 text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-ink">
                  Compare suite modules
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close comparison"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/[0.1] bg-white/70 text-ink hover:bg-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Product selector pills (pick 2–3) */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-[12px] text-ink-muted mr-1">
                Select 2–3:
              </span>
              {products.map((p) => {
                const isSelected = selected.includes(p.slug);
                return (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => toggleProduct(p.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                      isSelected
                        ? "border-ink bg-ink text-white"
                        : "border-ink/[0.12] bg-white/60 text-ink-secondary hover:border-ink/30"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    {p.name}
                  </button>
                );
              })}
            </div>

            {/* Side-by-side matrix */}
            <div
              className={`mt-7 grid grid-cols-1 gap-5 ${
                chosen.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
              }`}
            >
              {chosen.map((product) => (
                <motion.div
                  key={product.slug}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-ink/[0.08] bg-white/65 p-5 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div
                      className="h-[3px] w-12 rounded-full mb-4"
                      style={{ backgroundColor: product.theme.accent }}
                    />
                    <div className="flex items-center justify-between">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink/[0.06]"
                        style={{
                          backgroundColor: product.theme.tint,
                          color: product.theme.accent,
                        }}
                      >
                        <ProductIcon name={product.icon} className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                        {product.category}
                      </span>
                    </div>

                    <h4 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-ink">
                      {product.name}
                    </h4>
                    <p
                      className="mt-1 font-editorial italic text-[18px] leading-snug"
                      style={{ color: product.theme.accent }}
                    >
                      {product.tagline}
                    </p>

                    {/* Metrics */}
                    <div className="mt-5 grid grid-cols-3 gap-2 py-4 border-y border-ink/[0.08]">
                      {product.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="text-[15px] font-semibold text-ink tabular-nums">
                            {m.value}
                          </p>
                          <p className="text-[10px] text-ink-muted leading-tight">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Feature checklist */}
                    <ul className="mt-4 space-y-2.5 text-[12.5px] text-ink-secondary">
                      {product.features.map((f) => (
                        <li key={f.title} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 mt-0.5 shrink-0"
                            style={{ color: product.theme.accent }}
                          />
                          <span>{f.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="inline-flex items-center justify-between rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-white hover:bg-ink/88 transition-colors"
                  >
                    <span>Open {product.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
