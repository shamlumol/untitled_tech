"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Mail, Phone } from "lucide-react";
import Logo from "./Logo";
import { siteConfig } from "@/data/site";
import { products } from "@/data/products";

export default function Footer() {
  const [clock, setClock] = useState("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      data-nav-theme="dark"
      className="relative w-full bg-[#0E0E15] text-white border-t border-white/[0.08] overflow-hidden"
    >
      <div className="relative mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-14 border-b border-white/[0.1]">
          <div className="col-span-2 md:col-span-5">
            <Logo variant="full" size="lg" light />
            <p className="mt-6 max-w-sm text-[14px] leading-[1.65] text-white/60">
              {siteConfig.description}
            </p>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h4 className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/40">
              Products
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/40">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#products"
                  className="hover:text-white transition-colors"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/#story"
                  className="hover:text-white transition-colors"
                >
                  Story
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h4 className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-white/40">
              Connect
            </h4>
            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @untitledtech_"
                title="Instagram (@untitledtech_)"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] text-white/80 hover:text-white hover:bg-white/[0.14] hover:border-white/30 transition-all"
              >
                <Instagram className="w-4 h-4" strokeWidth={1.7} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send email"
                title={siteConfig.email}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] text-white/80 hover:text-white hover:bg-white/[0.14] hover:border-white/30 transition-all"
              >
                <Mail className="w-4 h-4" strokeWidth={1.7} />
              </a>
              <a
                href={siteConfig.phoneHref}
                aria-label="Call phone"
                title={siteConfig.phone}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] text-white/80 hover:text-white hover:bg-white/[0.14] hover:border-white/30 transition-all"
              >
                <Phone className="w-4 h-4" strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom signature watermark — centered with reliable staggered letterwise reveal & hover wave */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.038,
              },
            },
          }}
          className="pt-8 sm:pt-12 pb-6 sm:pb-9 flex justify-center overflow-hidden"
        >
          <p
            aria-label={siteConfig.name}
            className="font-editorial italic text-center text-[2.15rem] sm:text-[4.6rem] lg:text-[6.4rem] xl:text-[7.5rem] leading-[1] tracking-[-0.02em] text-white/[0.16] select-none flex flex-wrap justify-center gap-x-[0.28em]"
          >
            {siteConfig.name.split(" ").map((word, wIdx) => (
              <span key={wIdx} className="inline-flex py-3 -my-2">
                {word.split("").map((char, cIdx) => (
                  <motion.span
                    key={`${wIdx}-${cIdx}`}
                    aria-hidden="true"
                    variants={{
                      hidden: { y: 42, opacity: 0 },
                      visible: {
                        y: 0,
                        opacity: 1,
                        transition: {
                          duration: 0.58,
                          ease: [0.16, 1, 0.3, 1],
                        },
                      },
                    }}
                    whileHover={{
                      y: -10,
                      color: "rgba(255, 255, 255, 0.72)",
                      transition: { type: "spring", stiffness: 420, damping: 18 },
                    }}
                    className="inline-block cursor-default will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </p>
        </motion.div>

        <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12.5px] text-white/50">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>{siteConfig.location}</span>
            {clock && (
              <span className="inline-flex items-center gap-2 text-white/65 tabular-nums">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5CC9AE]" />
                {clock}
              </span>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
