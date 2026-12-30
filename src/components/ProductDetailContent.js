"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Image as ImageIcon,
  Link2,
  Maximize2,
  MessageCircle,
  Plus,
  X,
} from "lucide-react";
import { products } from "@/data/products";
import ProductIcon from "./IconBadge";
import { showToast } from "./ToastHost";

export default function ProductDetailContent({ product }) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [shotIdx, setShotIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxMedia, setLightboxMedia] = useState(null);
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

  const primaryLabel = product.primaryCta?.label || "Request walkthrough";
  const primaryHref = product.primaryCta?.href || "#contact";
  const secondaryLabel = product.secondaryCta?.label || "Capabilities";
  const secondaryHref = product.secondaryCta?.href || "#capabilities";

  const stepsSection = (
    <section className="border-b border-ink/[0.08] py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
          {product.stepsHeading || "How it starts"}
        </p>
        <div
          className={`mt-8 grid grid-cols-1 gap-8 sm:gap-10 ${
            product.steps.length === 4
              ? "sm:grid-cols-2 lg:grid-cols-4"
              : "md:grid-cols-3"
          }`}
        >
          {product.steps.map((step) => (
            <div key={step.num} className="border-t border-ink/[0.14] pt-5">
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

        {product.stepsFootnote && (
          <p className="mt-10 font-editorial italic text-2xl sm:text-3xl text-ink/85">
            {product.stepsFootnote}
          </p>
        )}
      </div>
    </section>
  );

  const capabilitiesSection = product.whatYouGet ? (
    <section
      id="capabilities"
      className="border-b border-ink/[0.08] py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        <div className="lg:col-span-4">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
            {product.featuresHeading || "What you get"}
          </h2>
        </div>
        <div className="lg:col-span-8 glass-plane rounded-3xl px-6 sm:px-10 py-2 divide-y divide-ink/[0.08]">
          {product.whatYouGet.map((item) => (
            <div
              key={item}
              className="py-5 sm:py-6 flex items-center gap-4 text-[18px] sm:text-[22px] font-medium tracking-[-0.02em] text-ink"
            >
              <Check
                className="w-5 h-5 shrink-0"
                style={{ color: product.theme.accent }}
                strokeWidth={2.2}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  ) : (
    <section
      id="capabilities"
      className="border-b border-ink/[0.08] py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-8 sm:pb-10 border-b border-ink/[0.1]">
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
            {product.featuresHeading || "Capabilities"}
          </h2>
        </div>

        <div className="divide-y divide-ink/[0.08]">
          {product.features.map((feat, idx) => (
            <div
              key={feat.title}
              className="group relative py-7 sm:py-10 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-baseline transition-colors hover:bg-white/30"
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
              <p className="md:col-span-7 text-[15px] sm:text-[15.5px] leading-[1.68] text-ink-secondary max-w-2xl">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const shots = product.example?.screenshots || [];
  const activeShot = shots[shotIdx] || shots[0];
  const hasPosterShowcase = Boolean(product.example?.poster);
  const activeLightbox = lightboxMedia || activeShot;

  const openLightbox = (media) => {
    setLightboxMedia(media || null);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxMedia(null);
  };

  const exampleSection = product.example && (
    <section
      id="example"
      className="border-b border-ink/[0.08] py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        {hasPosterShowcase ? (
          <div className="space-y-14 sm:space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Sample daily rate poster */}
              <div className="lg:col-span-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => openLightbox(product.example.poster)}
                  className="group glass-plane relative rounded-[1.75rem] p-2.5 sm:p-3 overflow-hidden max-w-[340px] w-full cursor-zoom-in text-left"
                >
                  <div className="relative overflow-hidden rounded-[1.25rem] bg-[#1a050b]">
                    <img
                      src={product.example.poster.src}
                      alt={product.example.poster.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="w-full h-auto object-cover select-none transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white border border-white/25 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  {product.example.poster.caption && (
                    <p className="mt-2.5 px-1.5 text-center text-[12px] text-ink-muted">
                      {product.example.poster.caption}
                    </p>
                  )}
                </button>
              </div>

              {/* Brand banner, app icon & summary */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3 max-w-xl">
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                    {product.example.eyebrow}
                  </p>
                  {product.example.title && (
                    <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
                      {product.example.title}
                    </h2>
                  )}
                  {product.example.text && (
                    <p className="text-[15.5px] leading-[1.72] text-ink-secondary">
                      {product.example.text}
                    </p>
                  )}
                </div>

                {product.example.banner && (
                  <div className="glass-plane rounded-[1.5rem] p-2 overflow-hidden">
                    <img
                      src={product.example.banner.src}
                      alt={product.example.banner.alt}
                      loading="lazy"
                      decoding="async"
                      draggable="false"
                      className="w-full h-auto rounded-[1.1rem] object-cover select-none"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {product.appIcon && (
                    <div className="flex items-center gap-3">
                      <img
                        src={product.appIcon}
                        alt={`${product.name} app icon`}
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-12 rounded-2xl border border-ink/[0.1] shadow-sm select-none"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-ink">
                          {product.name} App
                        </p>
                        <p className="text-[12px] text-ink-muted">
                          Mobile-first · Built for shop owners
                        </p>
                      </div>
                    </div>
                  )}

                  {product.websiteUrl && (
                    <a
                      href={product.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm:ml-auto inline-flex items-center gap-2 rounded-full border border-ink/[0.16] bg-white/35 px-5 py-2.5 text-[13px] font-medium text-ink hover:bg-white/60 transition-colors"
                    >
                      <span>Visit {product.websiteLabel || product.websiteUrl}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Shopcast mascots strip */}
            {product.example.mascots?.length > 0 && (
              <div className="space-y-6 pt-4 border-t border-ink/[0.08]">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                    Shopcast Mascots
                  </p>
                  <p className="text-[13px] text-ink-secondary">
                    Familiar faces across rate announcements, offers &amp; festival cards.
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                  {product.example.mascots.map((m) => (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => openLightbox({ src: m.src, alt: `${product.name} mascot — ${m.name}` })}
                      className="group glass-plane rounded-2xl p-2 overflow-hidden text-left cursor-zoom-in"
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-black/10">
                        <img
                          src={m.src}
                          alt={`${product.name} mascot — ${m.name}`}
                          loading="lazy"
                          decoding="async"
                          draggable="false"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] select-none"
                        />
                      </div>
                      <p className="mt-2.5 px-1 pb-0.5 text-[13.5px] font-medium text-ink">
                        {m.name}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : shots.length > 0 ? (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  {product.example.eyebrow}
                </p>
                {product.example.title && (
                  <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
                    {product.example.title}
                  </h2>
                )}
                {product.example.text && (
                  <p className="text-[15.5px] leading-[1.7] text-ink-secondary">
                    {product.example.text}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShotIdx((i) => (i - 1 + shots.length) % shots.length)}
                  aria-label="Previous screenshot"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/[0.14] bg-white/35 text-ink hover:bg-white/60 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setShotIdx((i) => (i + 1) % shots.length)}
                  aria-label="Next screenshot"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/[0.14] bg-white/35 text-ink hover:bg-white/60 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openLightbox(activeShot)}
                  aria-label="Expand screenshot"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/[0.14] bg-white/35 px-4 text-[12.5px] font-medium text-ink hover:bg-white/60 transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Expand</span>
                </button>
              </div>
            </div>

            {/* Screen selector tabs */}
            <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1">
              {shots.map((s, idx) => {
                const active = idx === shotIdx;
                return (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setShotIdx(idx)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-medium border transition-all ${
                      active
                        ? "bg-ink text-white border-ink"
                        : "border-ink/[0.12] bg-white/25 text-ink-secondary hover:text-ink hover:border-ink/30"
                    }`}
                  >
                    0{idx + 1} · {s.label}
                  </button>
                );
              })}
            </div>

            {/* Real screenshot showcase frame */}
            <div className="glass-plane rounded-[1.5rem] sm:rounded-[2rem] p-2 sm:p-3 overflow-hidden">
              <button
                type="button"
                onClick={() => openLightbox(activeShot)}
                className="relative block w-full overflow-hidden rounded-[1.1rem] sm:rounded-[1.45rem] bg-[#0B0F19] aspect-[1600/825] text-left cursor-zoom-in"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShot.src}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    draggable="false"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="h-full w-full object-contain select-none"
                  />
                </AnimatePresence>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-[12px] text-ink-muted">
              <span>
                Screen 0{shotIdx + 1} / 0{shots.length} — {activeShot.label}
              </span>
              {product.example.privacyNote && (
                <span>{product.example.privacyNote}</span>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 gap-10 lg:gap-14 items-center ${
              product.example.title || product.example.text ? "lg:grid-cols-12" : ""
            }`}
          >
            {(product.example.title || product.example.text) && (
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  {product.example.eyebrow}
                </p>
                {product.example.title && (
                  <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
                    {product.example.title}
                  </h2>
                )}
                {product.example.text && (
                  <p className="text-[15.5px] leading-[1.7] text-ink-secondary max-w-md">
                    {product.example.text}
                  </p>
                )}
              </div>
            )}

            <div
              className={
                product.example.title || product.example.text
                  ? "lg:col-span-7"
                  : "w-full max-w-4xl mx-auto"
              }
            >
              <div className="glass-plane relative rounded-[1.75rem] sm:rounded-[2rem] aspect-[16/10] flex flex-col items-center justify-center p-8 text-center border border-dashed border-ink/[0.16]">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-ink/[0.1] bg-white/40"
                  style={{ color: product.theme.accent }}
                >
                  <ImageIcon className="w-5 h-5" />
                </span>
                <p className="mt-4 text-[14.5px] font-medium text-ink">
                  [{product.example.placeholder}]
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen lightbox */}
      <AnimatePresence>
        {lightboxOpen && activeLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close fullscreen preview"
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.img
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              src={activeLightbox.src}
              alt={activeLightbox.alt}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[96vw] rounded-xl shadow-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );

  return (
    <main className="w-full">
      {/* Open full-bleed product header */}
      <section className="relative border-b border-ink/[0.08] overflow-hidden">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 pt-8 pb-14 sm:pt-14 sm:pb-24">
          {/* Top navigation strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-ink/[0.08]">
            <Link
              href="/#products"
              className="group inline-flex items-center gap-2 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>All products</span>
            </Link>

            <div className="flex overflow-x-auto no-scrollbar items-center gap-5 text-[13px] font-medium">
              {products.map((p, idx) => {
                const isCurrent = p.slug === product.slug;
                return (
                  <Link
                    key={p.slug}
                    href={`/products/${p.slug}`}
                    className={`shrink-0 transition-colors ${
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
          <div className="relative pt-10 sm:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-end">
            <span
              aria-hidden="true"
              className="pointer-events-none select-none font-editorial italic absolute right-0 -top-6 text-[9rem] sm:text-[18rem] leading-none opacity-[0.06]"
              style={{ color: product.theme.accent }}
            >
              {num}
            </span>

            <div className="lg:col-span-7 relative">
              {product.brandLogo && (
                <div className="mb-5">
                  <img
                    src={product.brandLogo.dark}
                    alt={product.brandLogo.alt}
                    draggable="false"
                    className="hidden dark:block h-10 sm:h-12 w-auto object-contain select-none"
                  />
                  <img
                    src={product.brandLogo.light}
                    alt={product.brandLogo.alt}
                    draggable="false"
                    className="block dark:hidden h-10 sm:h-12 w-auto object-contain select-none"
                  />
                </div>
              )}
              <div className="inline-flex items-center gap-2.5 text-[11.5px] sm:text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                <ProductIcon
                  name={product.icon}
                  className="w-4 h-4 shrink-0"
                  style={{ color: product.theme.accent }}
                />
                <span>
                  {product.heroEyebrow || `${product.category} · ${product.badge}`}
                </span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={`mt-4 font-medium tracking-[-0.04em] leading-[1.02] text-ink ${
                  product.heroHeadline
                    ? "text-4xl sm:text-6xl xl:text-[4.4rem]"
                    : "text-5xl sm:text-7xl xl:text-[5.5rem]"
                }`}
              >
                {product.heroHeadline || product.name}
              </motion.h1>
              {!product.hideHeroTagline && !product.heroHeadline && (
                <p
                  className="mt-3 font-editorial italic text-2xl sm:text-3xl"
                  style={{ color: product.theme.accent }}
                >
                  {product.tagline}
                </p>
              )}
            </div>

            <div className="lg:col-span-5 relative space-y-6">
              <p className="text-[15.5px] sm:text-[16px] leading-[1.7] text-ink-secondary">
                {product.heroDescription || product.description}
              </p>
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                <Link
                  href={primaryHref}
                  className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-medium text-white hover:bg-ink/88"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={secondaryHref}
                  className="inline-flex items-center rounded-full border border-ink/[0.16] bg-white/35 px-5 py-3 text-[13.5px] font-medium text-ink hover:bg-white/60 transition-colors"
                >
                  {secondaryLabel}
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
                {product.websiteUrl && (
                  <a
                    href={product.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/[0.14] bg-white/30 px-4 py-2.5 text-[12.5px] font-medium text-ink hover:bg-white/60 transition-colors"
                  >
                    <span>{product.websiteLabel || product.websiteUrl}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Generic metric ledger & overview bars (only for products without custom full-copy sheets) */}
          {!product.hideGenericStats && (
            <>
              <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 border-y border-ink/[0.08] divide-y md:divide-y-0 md:divide-x divide-ink/[0.08]">
                {product.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="py-6 sm:py-7 md:px-8 first:md:pl-0 last:md:pr-0"
                  >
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

              {product.previewRows?.length > 0 && (
                <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-7 sm:gap-8">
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
              )}
            </>
          )}
        </div>
      </section>

      {/* About band (Shopcast) */}
      {product.about && (
        <section className="border-b border-ink/[0.08] py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                {product.about.eyebrow}
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.08] text-ink">
                {product.about.heading}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-[16px] sm:text-[17.5px] leading-[1.78] text-ink-secondary max-w-3xl">
                {product.about.paragraph}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* "The problem" (CRM) */}
      {product.problem && (
        <section className="border-b border-ink/[0.08] py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                {product.problem.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
                {product.problem.heading}
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-6">
              <p className="font-editorial italic text-2xl sm:text-4xl leading-[1.24] text-ink/90 max-w-2xl">
                {product.problem.text}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Exact spreadsheet order:
          - Shopcast ("steps-first"): How it works -> What you get -> Example -> Closing
          - CRM (default): Problem -> What it can do -> Made yours -> Real example -> How it works -> FAQ -> Closing */}
      {product.sectionOrder === "steps-first" ? (
        <>
          {stepsSection}
          {capabilitiesSection}
          {exampleSection}
        </>
      ) : (
        <>
          {capabilitiesSection}
          {product.madeYours && (
            <section className="border-b border-ink/[0.08] py-16 sm:py-24">
              <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
                <div className="glass-plane rounded-[1.75rem] sm:rounded-[2rem] p-7 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                  <div className="lg:col-span-7">
                    <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                      {product.madeYours.eyebrow}
                    </p>
                    <h2
                      className="mt-3 font-editorial italic text-3xl sm:text-5xl leading-[1.1]"
                      style={{ color: product.theme.accent }}
                    >
                      {product.madeYours.heading}
                    </h2>
                  </div>
                  <p className="lg:col-span-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-ink-secondary">
                    {product.madeYours.text}
                  </p>
                </div>
              </div>
            </section>
          )}
          {exampleSection}
          {stepsSection}
        </>
      )}

      {/* Optional product-specific FAQ accordion (CRM) */}
      {product.faqs && product.faqs.length > 0 && (
        <section className="border-b border-ink/[0.08] py-16 sm:py-24">
          <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
                Questions, answered.
              </h2>
            </div>

            <div className="lg:col-span-8 glass-plane rounded-3xl px-5 sm:px-10 py-1 divide-y divide-ink/[0.08]">
              {product.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="group w-full flex items-start justify-between gap-4 text-left"
                    >
                      <span className="text-[16.5px] sm:text-[20px] font-medium tracking-[-0.015em] text-ink group-hover:text-[#5B54C7] dark:group-hover:text-[#C5BFFF] transition-colors">
                        {item.q}
                      </span>
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "border-[#5B54C7] bg-[#5B54C7] text-white rotate-45"
                            : "border-ink/[0.14] text-ink group-hover:border-ink"
                        }`}
                      >
                        <Plus className="w-4 h-4" strokeWidth={1.8} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-[15px] leading-[1.68] text-ink-secondary max-w-2xl">
                            {item.a}
                          </p>
                          {item.cta && (
                            <Link
                              href={item.cta.href}
                              className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-white hover:bg-ink/88"
                            >
                              <span>{item.cta.label}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Optional closing CTA strip + prev/next hairline links */}
      <section className="border-b border-ink/[0.08] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
          {product.closing && (
            <div
              className={`glass-plane rounded-[1.75rem] sm:rounded-[2rem] p-7 sm:p-12 flex flex-col lg:flex-row lg:items-center gap-7 mb-16 sm:mb-20 ${
                product.closing.heading || product.closing.text
                  ? "justify-between"
                  : "justify-center"
              }`}
            >
              {(product.closing.heading || product.closing.text) && (
                <div className="space-y-2 max-w-xl">
                  {product.closing.heading && (
                    <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
                      {product.closing.heading}
                    </h2>
                  )}
                  {product.closing.text && (
                    <p className="text-[15.5px] sm:text-[16px] leading-[1.65] text-ink-secondary">
                      {product.closing.text}
                    </p>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {product.closing.primaryCta && (
                  <Link
                    href={product.closing.primaryCta.href}
                    className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[14px] font-medium text-white hover:bg-ink/88"
                  >
                    <span>{product.closing.primaryCta.label}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
                {product.closing.websiteCta && (
                  <a
                    href={product.closing.websiteCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/[0.16] bg-white/40 px-6 py-3.5 text-[14px] font-medium text-ink hover:bg-white/65 transition-colors"
                  >
                    <span>{product.closing.websiteCta.label}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {product.closing.whatsappCta && (
                  <a
                    href={product.closing.whatsappCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink/[0.16] bg-white/40 px-6 py-3.5 text-[14px] font-medium text-ink hover:bg-white/65 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{product.closing.whatsappCta.label}</span>
                  </a>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
            <Link
              href={`/products/${prevProduct.slug}`}
              className="group inline-flex items-center gap-4 text-left"
            >
              <ArrowLeft className="w-5 h-5 text-ink-muted transition-transform group-hover:-translate-x-1" />
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  Previous
                </p>
                <p className="text-2xl font-medium text-ink group-hover:text-[#5B54C7] dark:group-hover:text-[#C5BFFF] transition-colors">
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
                <p className="text-2xl font-medium text-ink group-hover:text-[#5B54C7] dark:group-hover:text-[#C5BFFF] transition-colors">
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
