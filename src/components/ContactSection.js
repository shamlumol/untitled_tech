"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/data/site";
import { products } from "@/data/products";
import MagneticButton from "./MagneticButton";
import GlassTilt from "./GlassTilt";
import { showToast } from "./ToastHost";
import { triggerConfetti } from "./ConfettiHost";

const SERVICE_SUBJECTS = [
  { slug: "website", name: "Website" },
  { slug: "web-app", name: "Web App" },
  { slug: "mobile-app", name: "Mobile App" },
];

const SUBJECT_OPTIONS = [
  ...products.map((p) => ({ slug: p.slug, name: p.name })),
  ...SERVICE_SUBJECTS,
];

export default function ContactSection({ defaultProduct = "crm" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    product: defaultProduct,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const messageRef = useRef(null);

  // Listen for "Inquire" or "Send this setup" actions across the page
  useEffect(() => {
    function onSelect(e) {
      if (e.detail) {
        setSubmitted(false);
        setForm((prev) => ({ ...prev, product: e.detail }));
        setTimeout(() => messageRef.current?.focus(), 550);
      }
    }
    function onPrefill(e) {
      if (e.detail) {
        setSubmitted(false);
        setForm((prev) => ({
          ...prev,
          product: e.detail.product || prev.product,
          message: e.detail.message || prev.message,
        }));
      }
    }
    window.addEventListener("uts:select-product", onSelect);
    window.addEventListener("uts:prefill-contact", onPrefill);
    return () => {
      window.removeEventListener("uts:select-product", onSelect);
      window.removeEventListener("uts:prefill-contact", onPrefill);
    };
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const chosen = SUBJECT_OPTIONS.find((p) => p.slug === form.product);
    const productLabel = chosen ? chosen.name : form.product;
    const text = [
      `Hi Untitled Tech Solutions,`,
      ``,
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Interested in: ${productLabel}`,
      ``,
      `Message:`,
      form.message,
    ].join("\n");

    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setWhatsappUrl(url);
    setSubmitted(true);
    triggerConfetti();
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp with your inquiry");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      showToast("Email copied to clipboard");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative w-full py-14 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          {/* Left bold open invitation */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              Contact
            </p>
            <h2 className="mt-4 text-4xl sm:text-6xl font-medium tracking-[-0.036em] leading-[1.04] text-ink">
              Let&apos;s build{" "}
              <span className="font-editorial italic font-normal text-[#5B54C7] dark:text-[#C5BFFF]">
                together.
              </span>
            </h2>
            <p className="mt-5 max-w-md text-[15.5px] leading-[1.68] text-ink-secondary">
              Tell us about your team or the channels you run. We respond within
              one business day with thoughtful next steps.
            </p>

            {/* Open hairline contact ledger with one-click Copy Email action */}
            <div className="mt-8 sm:mt-12 border-t border-ink/[0.1] divide-y divide-ink/[0.1] text-[14.5px]">
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3">
                <span className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.12em] text-ink-muted shrink-0">
                  Email
                </span>
                <div className="flex items-center justify-between sm:justify-end gap-2.5 min-w-0">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-ink hover:text-[#5B54C7] dark:hover:text-[#C5BFFF] transition-colors truncate"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="shrink-0 inline-flex items-center gap-1 rounded-full border border-white/75 bg-white/35 px-2.5 py-1 text-[11px] font-medium text-ink-secondary hover:text-ink hover:bg-white/65 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#1F7A6D]" />
                        <span className="text-[#1F7A6D]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                  Phone
                </span>
                <a
                  href={siteConfig.phoneHref}
                  className="font-medium text-ink hover:text-[#5B54C7] dark:hover:text-[#C5BFFF] transition-colors tabular-nums"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                  Instagram
                </span>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink hover:text-[#5B54C7] dark:hover:text-[#C5BFFF] transition-colors"
                >
                  {siteConfig.instagramHandle}
                </a>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                <span className="text-[11.5px] sm:text-[12px] uppercase tracking-[0.12em] text-ink-muted">
                  Location
                </span>
                <span className="font-medium text-ink">
                  {siteConfig.location}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right open underline form on a liquid-glass plane */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <GlassTilt maxTilt={2.5} className="rounded-[1.75rem] sm:rounded-[2rem]">
              <div className="glass-plane rounded-[1.75rem] sm:rounded-[2rem] p-5 sm:p-11 lg:p-12">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                    className="py-12 space-y-5"
                  >
                    <div className="relative inline-flex items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border-2 border-[#5B54C7] animate-pulse-ring"
                      />
                      <motion.span
                        initial={{ scale: 0.7 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 320, damping: 20 }}
                        className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="w-5 h-5"
                          aria-hidden="true"
                        >
                          <motion.path
                            d="M5 12.5L9.5 17L19 7.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.45, delay: 0.1 }}
                          />
                        </svg>
                      </motion.span>
                    </div>
                    <h3 className="text-3xl font-medium tracking-[-0.025em] text-ink">
                      Thank you, {form.name || "there"}.
                    </h3>
                    <p className="max-w-md text-[15.5px] leading-[1.65] text-ink-secondary">
                      Your note about{" "}
                      <span className="font-medium text-ink capitalize">
                        {form.product}
                      </span>{" "}
                      is ready to send on WhatsApp. If WhatsApp didn&apos;t open
                      automatically, tap below.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <a
                        href={whatsappUrl || siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-sheen inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13.5px] font-medium text-white hover:bg-ink/88"
                      >
                        <span>Open message</span>
                        <ArrowRight className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setWhatsappUrl("");
                          setForm({
                            name: "",
                            email: "",
                            product: defaultProduct,
                            message: "",
                          });
                        }}
                        className="text-[13.5px] font-medium text-ink underline underline-offset-4 hover:text-ink-secondary"
                      >
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <label className="block">
                        <span className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                          Full name
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          className="input-line mt-1"
                        />
                      </label>

                      <label className="block">
                        <span className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                          Work email
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="Your email"
                          className="input-line mt-1"
                        />
                      </label>
                    </div>

                    <div>
                      <span className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                        Subject
                      </span>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 sm:gap-6 border-b border-ink/[0.12]">
                        {SUBJECT_OPTIONS.map((p) => {
                          const active = form.product === p.slug;
                          return (
                            <button
                              key={p.slug}
                              type="button"
                              onClick={() =>
                                setForm((prev) => ({ ...prev, product: p.slug }))
                              }
                              className={`relative pb-3 text-[13.5px] font-medium transition-colors ${
                                active
                                  ? "text-ink"
                                  : "text-ink-muted hover:text-ink"
                              }`}
                            >
                              {p.name}
                              {active && (
                                <motion.span
                                  layoutId="contactUnderline"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                  }}
                                  className="absolute left-0 right-0 -bottom-px h-[2px] bg-ink"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <label className="block">
                      <span className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                        Message
                      </span>
                      <textarea
                        ref={messageRef}
                        name="message"
                        required
                        rows={3}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Share a quick overview of what you're building..."
                        className="input-line mt-1 resize-none"
                      />
                    </label>

                    <MagneticButton strength={0.22}>
                      <button
                        type="submit"
                        className="btn-sheen group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-3.5 text-[14px] font-medium text-white transition-colors hover:bg-ink/88"
                      >
                        <span>Send inquiry</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
              </div>
            </GlassTilt>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
