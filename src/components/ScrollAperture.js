"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Globe, Layers, LayoutGrid, Smartphone } from "lucide-react";

const SERVICES = [
  {
    num: "01",
    slug: "website",
    title: "Websites",
    subtitle: "Business & brand websites",
    desc: "Fast, responsive websites designed around your brand — built to look sharp on every screen and turn visitors into enquiries.",
    accent: "#B8B1FF",
    icon: Globe,
  },
  {
    num: "02",
    slug: "web-app",
    title: "Web Applications",
    subtitle: "Portals, dashboards & tools",
    desc: "Custom web apps built around your exact workflow, permissions, and records — accessible cleanly from any browser.",
    accent: "#8EC0FF",
    icon: LayoutGrid,
  },
  {
    num: "03",
    slug: "mobile-app",
    title: "Mobile Applications",
    subtitle: "iOS & Android apps",
    desc: "Clean, reliable mobile apps engineered for everyday use by your customers, sales team, or store staff.",
    accent: "#7FE8CF",
    icon: Smartphone,
  },
  {
    num: "04",
    slug: "crm",
    title: "Custom Business Systems",
    subtitle: "Workflows & integrations",
    desc: "Tailored systems bringing customers, follow-ups, billing, and data together — with migration and training included.",
    accent: "#FFC2B0",
    icon: Layers,
  },
];

// Dedicated "Our Services" section showcasing Websites, Web Apps, Mobile Apps & Custom Systems.
export default function ScrollAperture() {
  function inquireService(slug) {
    window.dispatchEvent(new CustomEvent("uts:select-product", { detail: slug }));
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="services"
      aria-label="Our services"
      className="relative w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-14 scroll-mt-20"
    >
      <motion.div
        data-nav-theme="dark"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-[1520px] overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] border border-white/[0.14] bg-[#0B0B12] text-white px-5 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_26px_60px_-24px_rgba(0,0,0,0.65)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(55% 65% at 82% 22%, rgba(184,177,255,0.14) 0%, rgba(127,232,207,0.06) 44%, transparent 76%)",
          }}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-8 sm:pb-12 border-b border-white/[0.1]">
            <div>
              <p className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.26em] text-white/50">
                Our Services
              </p>
              <h2 className="mt-3 text-[2.1rem] sm:text-5xl font-medium tracking-[-0.038em] leading-[1.06]">
                We also design &amp; build{" "}
                <span
                  className="font-editorial italic font-normal bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(95deg, #FFFFFF 0%, #B8B1FF 45%, #7FE8CF 100%)",
                  }}
                >
                  custom digital products.
                </span>
              </h2>
            </div>
            <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/60 max-w-sm">
              From modern company websites to full web and mobile applications,
              built end to end around your business.
            </p>
          </div>

          {/* Open ruled service rows (no nested card soup!) */}
          <div className="divide-y divide-white/[0.08]">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.num}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative py-6 sm:py-8 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-2xl grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center transition-colors duration-250 hover:bg-white/[0.045]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 top-5 bottom-5 w-[2px] origin-top scale-y-0 transition-transform duration-300 group-hover:scale-y-100"
                    style={{ backgroundColor: service.accent }}
                  />

                  <div className="md:col-span-5 flex items-center gap-4 sm:gap-5">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.14] bg-white/[0.05] transition-transform duration-300 group-hover:scale-105"
                      style={{ color: service.accent }}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/42">
                        {service.num} · {service.subtitle}
                      </p>
                      <h3 className="mt-1 text-xl sm:text-2xl font-medium tracking-[-0.025em] text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="md:col-span-5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/65">
                    {service.desc}
                  </p>

                  <div className="md:col-span-2 flex md:justify-end">
                    <button
                      type="button"
                      onClick={() => inquireService(service.slug)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.16] bg-white/[0.05] px-4 py-2 text-[12.5px] font-medium text-white/85 hover:text-[#0B0B12] hover:bg-white hover:border-white transition-all duration-200"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
