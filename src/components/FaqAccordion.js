"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    num: "01",
    q: "Can we start with just one module and expand later?",
    a: "Yes. Every discipline works gracefully on its own and connects seamlessly the moment you enable another — sharing one catalog, one customer graph, and one clean ledger.",
  },
  {
    num: "02",
    q: "Does everything keep working when venue Wi-Fi drops?",
    a: "Our retail layer is engineered with offline continuity, queuing transactions cleanly on-device and reconciling automatically the instant connectivity returns.",
  },
  {
    num: "03",
    q: "How long does it take to onboard a new team?",
    a: "Most teams import contacts, organize their catalog, and complete their first live session or checkout within a single afternoon — zero lengthy training manuals required.",
  },
  {
    num: "04",
    q: "How does Untitled Tech Solution handle custom workflows?",
    a: "We partner directly with growing brands to tailor layouts, reporting cadences, and integrations so the software molds effortlessly around the way you actually operate.",
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section
      aria-label="Frequently asked questions"
      className="relative w-full border-b border-ink/[0.08] py-14 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-4">
          <p className="text-[11.5px] font-medium uppercase tracking-[0.2em] text-ink-muted">
            Common Questions
          </p>
          <h2 className="mt-4 text-3xl sm:text-5xl font-medium tracking-[-0.032em] leading-[1.06] text-ink">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                whileInView={{ y: "0%", opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                Clear answers,{" "}
                <span className="font-editorial italic font-normal text-[#5B54C7] dark:text-[#C5BFFF]">
                  no jargon.
                </span>
              </motion.span>
            </span>
          </h2>
          <p className="mt-4 text-[15px] leading-[1.68] text-ink-secondary max-w-sm">
            Everything teams usually ask before moving to a calmer, unified
            operating suite.
          </p>
        </div>

        <div className="lg:col-span-8 glass-plane relative rounded-3xl px-5 sm:px-10 py-1 sm:py-2 overflow-hidden divide-y divide-white/55">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-white to-transparent"
          />
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-5 sm:py-7"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="group w-full flex items-start justify-between gap-4 sm:gap-6 text-left"
                >
                  <div className="flex items-baseline gap-3.5 sm:gap-7">
                    <span
                      className={`text-[12px] font-semibold tabular-nums shrink-0 transition-colors ${
                        isOpen ? "text-[#5B54C7] dark:text-[#C5BFFF]" : "text-ink-muted"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="text-[16.5px] sm:text-[22px] font-medium tracking-[-0.02em] leading-snug text-ink group-hover:text-[#5B54C7] dark:group-hover:text-[#C5BFFF] transition-colors">
                      {item.q}
                    </span>
                  </div>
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
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3.5 pl-0 sm:pl-12 pr-0 sm:pr-8 text-[14.5px] sm:text-[16px] leading-[1.68] text-ink-secondary max-w-2xl">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
