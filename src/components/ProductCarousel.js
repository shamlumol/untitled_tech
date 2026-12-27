"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Columns2, Eye, MessageSquare, X } from "lucide-react";
import { DEFAULT_ACTIVE_INDEX, products } from "@/data/products";
import ProductIcon from "./IconBadge";
import MagneticButton from "./MagneticButton";
import ScrambleText from "./ScrambleText";
import CompareModal from "./CompareModal";

export default function ProductCarousel() {
  const [active, setActive] = useState(DEFAULT_ACTIVE_INDEX);
  const [previewProduct, setPreviewProduct] = useState(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const total = products.length;

  const goPrev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard shortcuts: Left / Right arrows and 1–5 direct jumps
  useEffect(() => {
    function handleKey(e) {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= total) {
        setActive(num - 1);
      }
      if (e.key === "Escape") {
        setPreviewProduct(null);
        setCompareOpen(false);
      }
      if (e.key.toLowerCase() === "c" && !e.metaKey && !e.ctrlKey) {
        setCompareOpen((v) => !v);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goPrev, goNext, total]);

  function inquireProduct(slug) {
    window.dispatchEvent(
      new CustomEvent("uts:select-product", { detail: slug })
    );
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  }

  const activeProduct = products[active];

  return (
    <section
      id="products"
      className="relative w-full border-b border-ink/[0.08] py-14 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        {/* Open header row with Play/Pause + arrow controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Product Display — Press 1–5 or Arrows
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
              One suite,{" "}
              <span className="font-editorial italic font-normal text-[1.1em] text-[#5B54C7] dark:text-[#C5BFFF]">
                five disciplines.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center text-[12.5px] font-medium tabular-nums text-ink-muted mr-1 hidden sm:inline-flex">
              <span>0</span>
              <span className="relative inline-flex h-[18px] w-[10px] overflow-hidden items-center justify-center">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={active}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute text-ink font-semibold"
                  >
                    {active + 1}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="ml-1">/ 0{total}</span>
            </span>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              aria-label="Compare products"
              title="Compare products (C)"
              className="flex h-10 items-center gap-1.5 px-3.5 rounded-full border border-white/70 bg-white/25 text-[12px] font-medium text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-colors hover:bg-white/45"
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Compare</span>
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous product"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/25 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all hover:bg-white/45 active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next product"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/25 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] transition-all hover:bg-white/45 active:scale-95"
            >
              <ArrowRight className="w-4 h-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>

        {/* FULL-WIDTH LIQUID-GLASS ACCORDION STAGE (Desktop) */}
        <div className="hidden lg:flex h-[510px] w-full overflow-hidden rounded-[2rem] glass-plane-blur divide-x divide-white/40">
          {products.map((product, idx) => {
            const isActive = idx === active;
            const num = `0${idx + 1}`;

            return (
              <motion.div
                key={product.slug}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 240, damping: 30 },
                }}
                onClick={() => {
                  if (!isActive) {
                    setActive(idx);
                  }
                }}
                style={{
                  flex: isActive ? 5.2 : 1,
                }}
                className={`relative h-full overflow-hidden transition-colors duration-300 ${
                  isActive
                    ? "carousel-pane-active"
                    : "carousel-pane-idle group cursor-pointer"
                }`}
              >
                {/* Top colored accent bar (animates progress when auto-tour is on!) */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[3px] transition-opacity duration-300"
                  style={{
                    backgroundColor: product.theme.accent,
                    opacity: isActive ? 1 : 0.3,
                  }}
                />

                {isActive ? (
                  <motion.div
                    key={`open-${product.slug}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35, delay: 0.08 }}
                    className="relative h-full flex flex-col justify-between p-10 xl:p-12 glass-shimmer-beam"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={{ opacity: 0, scale: 0.85, y: 20 }}
                      animate={{ opacity: 0.09, scale: 1, y: 0 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none select-none font-editorial italic absolute -right-4 -top-8 text-[14rem] leading-none"
                      style={{ color: product.theme.accent }}
                    >
                      {num}
                    </motion.span>

                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.06 }}
                      className="relative flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/75 bg-white/40"
                          style={{ color: product.theme.accent }}
                        >
                          <ProductIcon name={product.icon} className="w-[18px] h-[18px]" />
                        </span>
                        <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                          {num} — {product.category}
                        </span>
                      </div>
                      <span
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.12em]"
                        style={{ color: product.theme.accent }}
                      >
                        <motion.span
                          animate={{ opacity: [1, 0.3, 1], scale: [1, 1.25, 1] }}
                          transition={{ duration: 2.2, repeat: Infinity }}
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: product.theme.accent }}
                        />
                        {product.badge}
                      </span>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                      className="relative max-w-2xl"
                    >
                      <h3 className="text-5xl xl:text-6xl font-medium tracking-[-0.038em] text-ink">
                        <ScrambleText text={product.name} />
                      </h3>
                      <p
                        className="mt-2 font-editorial italic text-2xl xl:text-[28px]"
                        style={{ color: product.theme.accent }}
                      >
                        {product.tagline}
                      </p>
                      {product.description && (
                        <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-secondary max-w-xl">
                          {product.description}
                        </p>
                      )}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.2 }}
                      className="relative pt-7 border-t border-white/50 flex flex-wrap items-end justify-between gap-6"
                    >
                      <div className="flex items-center gap-10 xl:gap-12">
                        {product.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="text-2xl font-semibold tracking-[-0.025em] text-ink tabular-nums">
                              {m.value}
                            </p>
                            <p className="mt-0.5 text-[11.5px] uppercase tracking-[0.08em] text-ink-muted">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewProduct(product);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/35 px-4 py-3 text-[13px] font-medium text-ink transition-colors hover:bg-white/65"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick look</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            inquireProduct(product.slug);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/35 px-4 py-3 text-[13px] font-medium text-ink transition-colors hover:bg-white/65"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Inquire</span>
                        </button>
                        <MagneticButton strength={0.22}>
                          <Link
                            href={`/products/${product.slug}`}
                            className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-ink/88"
                          >
                            <span>{product.cardCta || `Explore ${product.name}`}</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </MagneticButton>
                      </div>
                    </motion.div>
                  </motion.div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-between py-9 px-3">
                    <span className="text-[12px] font-medium tabular-nums text-ink-muted transition-colors group-hover:text-ink">
                      {num}
                    </span>
                    <span
                      className="font-medium text-[18px] tracking-[-0.015em] text-ink-secondary select-none whitespace-nowrap transition-transform duration-300 group-hover:scale-105 group-hover:text-ink"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                    >
                      {product.name}
                    </span>
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/60 bg-white/30 transition-transform duration-300 group-hover:scale-110"
                      style={{ color: product.theme.accent }}
                    >
                      <ProductIcon name={product.icon} className="w-4 h-4" />
                    </span>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / Tablet clean tabs + glass panel */}
        <div className="lg:hidden space-y-5">
          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 -mx-5 px-5">
            {products.map((p, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => {
                    setActive(idx);
                  }}
                  className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium border transition-colors ${
                    isCurrent
                      ? "bg-ink text-white border-ink"
                      : "bg-white/25 text-ink-secondary border-white/65"
                  }`}
                >
                  0{idx + 1} · {p.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="glass-plane rounded-3xl p-5 sm:p-7 relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[3px]"
                style={{ backgroundColor: activeProduct.theme.accent }}
              />
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                  0{active + 1} — {activeProduct.category}
                </span>
                <span
                  className="text-[11px] font-medium uppercase tracking-[0.1em] shrink-0"
                  style={{ color: activeProduct.theme.accent }}
                >
                  {activeProduct.badge}
                </span>
              </div>
              <h3 className="mt-4 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
                {activeProduct.name}
              </h3>
              <p
                className="mt-1.5 font-editorial italic text-xl"
                style={{ color: activeProduct.theme.accent }}
              >
                {activeProduct.tagline}
              </p>
              {activeProduct.description && (
                <p className="mt-3.5 text-[14.5px] leading-[1.62] text-ink-secondary">
                  {activeProduct.description}
                </p>
              )}
              <div className="mt-5 pt-4 border-t border-white/50 grid grid-cols-3 gap-3">
                {activeProduct.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-[16px] sm:text-lg font-semibold text-ink tabular-nums">
                      {m.value}
                    </p>
                    <p className="text-[10.5px] text-ink-muted leading-tight">{m.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewProduct(activeProduct)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/35 px-3.5 py-2.5 text-[12.5px] font-medium text-ink"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Quick</span>
                </button>
                <button
                  type="button"
                  onClick={() => inquireProduct(activeProduct.slug)}
                  className="rounded-full border border-white/75 bg-white/35 px-3.5 py-2.5 text-[12.5px] font-medium text-ink"
                >
                  Inquire
                </button>
                <Link
                  href={`/products/${activeProduct.slug}`}
                  className="flex-1 min-w-[120px] inline-flex items-center justify-between rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-white"
                >
                  <span>{activeProduct.cardCta || "Explore"}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {/* Liquid-glass Quick Look slide-over drawer */}
      <AnimatePresence>
        {previewProduct && (
          <motion.div
            key="quicklook-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewProduct(null)}
            className="fixed inset-0 z-[55] flex justify-end bg-[#111118]/25 backdrop-blur-sm"
          >
            <motion.aside
              key="quicklook-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-lg overflow-y-auto border-l border-white/80 bg-white/88 backdrop-blur-2xl p-7 sm:p-10 shadow-[-24px_0_60px_-24px_rgba(17,17,24,0.28)] flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-6 border-b border-ink/[0.08]">
                  <span
                    className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.16em]"
                    style={{ color: previewProduct.theme.accent }}
                  >
                    <ProductIcon name={previewProduct.icon} className="w-4 h-4" />
                    Quick Look · {previewProduct.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewProduct(null)}
                    aria-label="Close quick look"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/[0.1] bg-white/60 text-ink hover:bg-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="mt-7 text-4xl font-medium tracking-[-0.035em] text-ink">
                  {previewProduct.name}
                </h3>
                <p
                  className="mt-1.5 font-editorial italic text-2xl"
                  style={{ color: previewProduct.theme.accent }}
                >
                  {previewProduct.tagline}
                </p>
                {previewProduct.description && (
                  <p className="mt-4 text-[14.5px] leading-[1.65] text-ink-secondary">
                    {previewProduct.description}
                  </p>
                )}

                <div className="mt-7 grid grid-cols-3 gap-4 py-5 border-y border-ink/[0.08]">
                  {previewProduct.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-xl font-semibold text-ink tabular-nums">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 space-y-3.5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                    Key Capabilities
                  </p>
                  {previewProduct.features.map((feat) => (
                    <div
                      key={feat.title}
                      className="rounded-2xl border border-ink/[0.06] bg-white/55 p-4"
                    >
                      <p className="text-[14px] font-semibold text-ink">
                        {feat.title}
                      </p>
                      {feat.desc && (
                        <p className="mt-1 text-[13px] leading-[1.55] text-ink-secondary">
                          {feat.desc}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-ink/[0.08] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const slug = previewProduct.slug;
                    setPreviewProduct(null);
                    inquireProduct(slug);
                  }}
                  className="rounded-full border border-ink/[0.14] bg-white/70 px-5 py-3 text-[13px] font-medium text-ink hover:bg-white transition-colors"
                >
                  Inquire
                </button>
                <Link
                  href={`/products/${previewProduct.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[13.5px] font-medium text-white hover:bg-ink/88 transition-colors"
                >
                  <span>Open full page</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <CompareModal open={compareOpen} onClose={() => setCompareOpen(false)} />
    </section>
  );
}
