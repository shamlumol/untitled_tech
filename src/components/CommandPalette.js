"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Home,
  Mail,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";
import ProductIcon from "./IconBadge";
import { showToast } from "./ToastHost";
import { toggleTheme } from "./ThemeLayer";

export function openCommandPalette() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("uts:open-palette"));
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(
    () => [
      ...products.map((p, idx) => ({
        id: `prod-${p.slug}`,
        group: "Products",
        label: p.name,
        hint: p.category,
        accent: p.theme.accent,
        icon: () => (
          <ProductIcon name={p.icon} className="w-4 h-4" style={{ color: p.theme.accent }} />
        ),
        run: () => router.push(`/products/${p.slug}`),
        shortcut: `${idx + 1}`,
      })),
      {
        id: "nav-home",
        group: "Navigate",
        label: "Home",
        hint: "Top of page",
        icon: () => <Home className="w-4 h-4" />,
        run: () => {
          router.push("/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
      {
        id: "nav-story",
        group: "Navigate",
        label: "Our Story",
        hint: "Scroll to story",
        icon: () => <BookOpen className="w-4 h-4" />,
        run: () => {
          const el = document.getElementById("story");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else router.push("/#story");
        },
      },
      {
        id: "nav-contact",
        group: "Navigate",
        label: "Contact & Inquiry",
        hint: "Scroll to form",
        icon: () => <Mail className="w-4 h-4" />,
        run: () => {
          const el = document.getElementById("contact");
          if (el) el.scrollIntoView({ behavior: "smooth" });
          else router.push("/#contact");
        },
      },
      {
        id: "act-copy-email",
        group: "Quick Actions",
        label: "Copy email address",
        hint: siteConfig.email,
        icon: () => <Copy className="w-4 h-4" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(siteConfig.email);
            showToast("Email copied to clipboard");
          } catch {
            showToast(siteConfig.email);
          }
        },
      },
      {
        id: "act-toggle-theme",
        group: "Quick Actions",
        label: "Toggle dark starry theme",
        hint: "Switch Iris ↔ Dark starry theme",
        icon: () => <Moon className="w-4 h-4" />,
        run: () => toggleTheme(),
        shortcut: "D",
      },
      {
        id: "act-replay-intro",
        group: "Quick Actions",
        label: "Replay logo intro",
        hint: "Circular iris shutter reveal",
        icon: () => <RotateCcw className="w-4 h-4" />,
        run: () => {
          window.location.href = "/";
        },
      },
    ],
    [router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      } else if (open && filtered.length) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setActiveIdx((i) => (i + 1) % filtered.length);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
        } else if (e.key === "Enter") {
          e.preventDefault();
          const chosen = filtered[activeIdx];
          if (chosen) {
            setOpen(false);
            setQuery("");
            chosen.run();
          }
        }
      }
    }

    function onOpenEvent() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("uts:open-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("uts:open-palette", onOpenEvent);
    };
  }, [open, filtered, activeIdx]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery("");
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[14vh] px-4 bg-[#111118]/28 backdrop-blur-sm"
        >
          <motion.div
            key="palette-dialog"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/80 bg-white/85 backdrop-blur-2xl shadow-[0_32px_80px_-20px_rgba(17,17,24,0.35)]"
          >
            {/* Search input row */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-ink/[0.08]">
              <Search className="w-4 h-4 text-ink-muted shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a product, section, or action…"
                className="w-full bg-transparent text-[14.5px] text-ink placeholder:text-ink-muted/70 focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center rounded-md border border-ink/[0.12] bg-white/60 px-1.5 py-0.5 text-[10.5px] font-medium text-ink-muted">
                ESC
              </kbd>
            </div>

            {/* Action list */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-[13.5px] text-ink-muted flex flex-col items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>No matching actions for “{query}”</span>
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => {
                        setOpen(false);
                        setQuery("");
                        item.run();
                      }}
                      className={`w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? "bg-ink text-white"
                          : "text-ink hover:bg-ink/[0.05]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                            selected
                              ? "border-white/20 bg-white/15 text-white"
                              : "border-ink/[0.08] bg-white/70 text-ink-secondary"
                          }`}
                        >
                          {item.icon()}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-medium truncate">
                            {item.label}
                          </p>
                          <p
                            className={`text-[11.5px] truncate ${
                              selected ? "text-white/65" : "text-ink-muted"
                            }`}
                          >
                            {item.hint}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.shortcut && (
                          <kbd
                            className={`hidden sm:inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                              selected
                                ? "border-white/25 text-white/80"
                                : "border-ink/[0.12] text-ink-muted"
                            }`}
                          >
                            {item.shortcut}
                          </kbd>
                        )}
                        <ArrowRight
                          className={`w-3.5 h-3.5 ${
                            selected ? "opacity-90" : "opacity-0"
                          }`}
                        />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-5 py-2.5 border-t border-ink/[0.08] bg-white/40 text-[11px] text-ink-muted">
              <span>Navigate with ↑ ↓ · Select with Enter</span>
              <span className="font-medium">{siteConfig.name}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
