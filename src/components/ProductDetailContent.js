"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Link2 } from "lucide-react";
import { products } from "@/data/products";
import ProductIcon from "./IconBadge";
import { showToast } from "./ToastHost";

export default function ProductDetailContent({ product }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const currentIndex = products.findIndex((p) => p.slug === product.slug);
  const num = `0${currentIndex + 1}`;
  const prevProduct =
    products[(currentIndex - 1 + products.length) % products.length];
  const nextProduct = products[(currentIndex + 1) % products.length];

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast(`${product.name} link copied`);
      setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  }

  return (
    <main className="w-full">
      {/* Open full-bleed product header */}
      <section className="relative border-b border-ink/[0.08] overflow-hidden">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pt-14 sm:pb-24">
          {/* Top navigation strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-ink/[0.08]">
            <Link
              href="/#products"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>All products</span>
            </Link>

            <div className="flex flex-wrap items-center gap-5 text-[13px] font-medium">
              {products.map((p, idx) => {
                const isCurrent = p.slug === product.slug;
                return (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className={`transition-colors ${
                      isCurrent
                        ? "text-ink underline underline-offset-8 decoration-2"
                        : "text-ink-muted hover:text-ink"
                    }`}
                    style={
                      isCurrent
                        ? { textDecorationColor: p.theme.accent }
                        : undefined
                    }
                  >
                    0{idx + 1} {p.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Monumental title split */}
          <div className="relative pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-editorial italic absolute right-0 -top-6 text-[13rem] sm:text-[18rem] leading-none opacity-[0.06]"
              style={{ color: product.theme.accent }}
            >
              {num}
            </span>

            <div className="lg:col-span-7 relative">
              <div className="inline-flex items-center gap-3 text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                <ProductIcon
                  name={product.icon}
                  className="w-4 h-4"
                  style={{ color: product.theme.accent }}
                />
                <span>
                  {product.category} · {product.badge}
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 text-5xl sm:text-7xl xl:text-[5.5rem] font-medium tracking-[-0.04em] leading-[0.98] text-ink"
              >
                {product.name}
              </motion.h1>
              <p
                className="mt-3 font-editorial italic text-2xl sm:text-4xl"
                style={{ color: product.theme.accent }}
              >
                {product.tagline}
              </p>
            </div>

            <div className="lg:col-span-5 relative space-y-6">
              <p className="text-[16px] leading-[1.7] text-ink-secondary">
                {product.description}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#contact"
                  className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-medium text-white hover:bg-ink/88"
                >
                  <span>Request walkthrough</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="#capabilities"
                  className="text-[13.5px] font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                >
                  Capabilities
                </a>
                <button
                  type="button"
                  onClick={copyPageLink}
                  className="glass-plane inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12.5px] font-medium text-ink hover:bg-white/60 transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F7A6D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" />
                      <span>Share link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Open metric ledger */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border-y border-ink/[0.08] divide-y md:divide-y-0 md:divide-x divide-ink/[0.08]">
            {product.metrics.map((m) => (
              <div key={m.label} className="py-7 md:px-8 first:md:pl-0 last:md:pr-0">
                <p
                  className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] tabular-nums"
                  style={{ color: product.theme.accent }}
                >
                  {m.value}
                </p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Single clean frosted overview bar strip (no box soup) */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.previewRows.map((row) => (
              <div key={row.label} className="space-y-2.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-ink-secondary">{row.label}</span>
                  <span className="font-semibold tabular-nums text-ink">
                    {row.value}
                  </span>
                </div>
                <div className="h-[3px] w-full rounded-full bg-ink/[0.08] overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: row.progress / 100 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full origin-left rounded-full"
                    style={{ backgroundColor: product.theme.accent }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open capabilities ledger — ruled rows, no cards! */}
      <section
        id="capabilities"
        className="border-b border-ink/[0.08] py-20 sm:py-24 scroll-mt-16"
      >
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-baseline justify-between gap-4 pb-10 border-b border-ink/[0.1]">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
              Capabilities
            </h2>
            <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-muted">
              <Check
                className="w-3.5 h-3.5"
                style={{ color: product.theme.accent }}
              />
              Synced across the suite
            </span>
          </div>

          <div className="divide-y divide-ink/[0.08]">
            {product.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="group relative py-8 sm:py-10 px-4 -mx-4 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline transition-colors hover:bg-white/30"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-6 bottom-6 w-[2px] origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
                  style={{ backgroundColor: product.theme.accent }}
                />
                <span className="md:col-span-1 text-[12px] font-medium tabular-nums text-ink-muted">
                  0{idx + 1}
                </span>
                <h3 className="md:col-span-4 text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink">
                  {feat.title}
                </h3>
                <p className="md:col-span-7 text-[15.5px] leading-[1.68] text-ink-secondary max-w-2xl">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding 3-column strip + prev/next hairline links */}
      <section className="border-b border-ink/[0.08] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
            How it starts
          </p>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-10">
            {product.steps.map((step) => (
              <div
                key={step.num}
                className="border-t border-ink/[0.14] pt-5"
              >
                <span
                  className="text-[12px] font-semibold tabular-nums"
                  style={{ color: product.theme.accent }}
                >
                  {step.num}
                </span>
                <h3 className="mt-2 text-xl font-medium text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-ink-secondary">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-10 border-t border-ink/[0.1] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
            <Link
              href={`/products/${prevProduct.slug}`}
              className="group inline-flex items-center gap-4 text-left"
            >
              <ArrowLeft className="w-5 h-5 text-ink-muted transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Previous
                </p>
                <p className="text-2xl font-medium text-ink group-hover:text-[#5B54C7] transition-colors">
                  {prevProduct.name}
                </p>
              </div>
            </Link>

            <Link
              href={`/products/${nextProduct.slug}`}
              className="group inline-flex items-center justify-end gap-4 text-right"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Next
                </p>
                <p className="text-2xl font-medium text-ink group-hover:text-[#5B54C7] transition-colors">
                  {nextProduct.name}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-ink-muted transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
