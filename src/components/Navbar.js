"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { openCommandPalette } from "./CommandPalette";

export default function Navbar({ isDetailPage = false, hideLogo = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let lastScrolled = false;
    let lastDark = true;
    let rafPending = false;
    let darkEls = Array.from(document.querySelectorAll('[data-nav-theme="dark"]'));

    const check = () => {
      rafPending = false;
      const nextScrolled = window.scrollY > 24;
      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }

      // In global dark mode, Navbar always uses white logo + white links
      const isGlobalDark = document.documentElement.classList.contains("dark");
      let hittingDark = isGlobalDark;
      if (!hittingDark) {
        const probeY = 50;
        for (const el of darkEls) {
          const r = el.getBoundingClientRect();
          if (r.top <= probeY && r.bottom >= probeY) {
            hittingDark = true;
            break;
          }
        }
      }
      if (hittingDark !== lastDark) {
        lastDark = hittingDark;
        setOnDark(hittingDark);
      }
    };

    const scheduleCheck = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(check);
      }
    };

    const onResize = () => {
      darkEls = Array.from(document.querySelectorAll('[data-nav-theme="dark"]'));
      scheduleCheck();
    };

    check();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("uts:theme-changed", check);
    return () => {
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("uts:theme-changed", check);
    };
  }, []);

  useEffect(() => {
    if (isDetailPage) {
      setActiveSection("products");
      return;
    }

    const ids = ["products", "story", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 260) {
          setActiveSection("");
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 220) setActiveSection("");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, [isDetailPage]);

  const navLinks = [
    { key: "products", label: "Products", href: isDetailPage ? "/#products" : "#products" },
    { key: "story", label: "Story", href: isDetailPage ? "/#story" : "#story" },
    { key: "contact", label: "Contact", href: "#contact" },
  ];

  const barClass = onDark
    ? "bg-[#0F0F17]/78 backdrop-blur-md border border-white/[0.16] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_38px_-18px_rgba(0,0,0,0.55)]"
    : scrolled
    ? "glass-nav-scrolled"
    : "glass-nav";

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 w-full px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3">
        <div
          className={`mx-auto w-full max-w-[1520px] rounded-2xl px-4 sm:px-6 h-[64px] sm:h-[76px] flex items-center justify-between gap-4 transition-colors duration-300 ${barClass}`}
        >
          {/* LEFT — Cross-fading dark/white official logo */}
          <Link
            id="navbar-logo-target"
            href="/"
            style={{ opacity: hideLogo ? 0 : 1 }}
            className="relative inline-flex items-center shrink-0 transition-opacity duration-150 hover:opacity-85"
          >
            <img
              src="/logo-full-dark.png"
              alt="Untitled Tech Solutions"
              className={`h-[38px] sm:h-[50px] w-auto object-contain select-none transition-opacity duration-300 ${
                onDark ? "opacity-0" : "opacity-100"
              }`}
              draggable="false"
            />
            <img
              src="/logo-full-white.png"
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-[38px] sm:h-[50px] w-auto object-contain select-none transition-opacity duration-300 ${
                onDark ? "opacity-100" : "opacity-0"
              }`}
              draggable="false"
            />
          </Link>

          {/* CENTER — Adaptive scroll-spy navigation links */}
          <nav className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => {
              const isActive = activeSection === link.key;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`group relative py-1 text-[13.5px] font-medium transition-colors duration-300 ${
                    onDark
                      ? isActive
                        ? "text-white"
                        : "text-white/70 hover:text-white"
                      : isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className={`absolute left-0 right-0 -bottom-1 h-[1.5px] transition-colors duration-300 ${
                        onDark ? "bg-white" : "bg-[#5B54C7]"
                      }`}
                    />
                  ) : (
                    <span
                      className={`absolute left-0 right-0 -bottom-1 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                        onDark ? "bg-white/60" : "bg-ink/40"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT — Adaptive Quick search pill */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick search and actions"
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] font-medium transition-all duration-300 ${
                onDark
                  ? "border-white/20 bg-white/[0.08] text-white hover:bg-white/[0.16]"
                  : "border-ink/[0.12] bg-white/80 text-ink hover:bg-white shadow-sm"
              }`}
            >
              <Search className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Menu</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`md:hidden p-2 -mr-1 rounded-xl transition-colors duration-300 ${
              onDark
                ? "text-white hover:bg-white/10"
                : "text-ink hover:bg-white/40"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile slide-down glass menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -6 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className={`md:hidden mt-2 overflow-hidden rounded-2xl border ${
                onDark
                  ? "bg-[#0F0F17]/92 backdrop-blur-md border-white/[0.16]"
                  : "glass-nav-scrolled"
              }`}
            >
              <div className="px-5 py-4 space-y-2.5">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block py-1.5 text-[15px] font-medium ${
                      onDark ? "text-white" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openCommandPalette();
                  }}
                  className={`mt-2 w-full flex items-center justify-center gap-2 rounded-full border py-2.5 text-[13.5px] font-medium ${
                    onDark
                      ? "border-white/20 bg-white/10 text-white"
                      : "border-ink/[0.12] bg-white/60 text-ink"
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Quick search &amp; actions</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div aria-hidden="true" className="h-[76px] sm:h-[88px] w-full shrink-0" />
    </>
  );
}
