import Link from "next/link";
import { Instagram, Mail, Phone, ArrowLeft } from "lucide-react";
import Logo from "@/components/Logo";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: `Thank You — ${siteConfig.name}`,
  description: "Thank you for visiting Untitled Tech Solutions.",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen w-full bg-[#0B0B11] text-white flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 50% at 50% 42%, rgba(142,134,255,0.18) 0%, rgba(255,194,176,0.06) 45%, transparent 75%)",
        }}
      />

      <div className="relative flex flex-col items-center text-center max-w-xl">
        <Logo variant="full" size="xl" light />

        <div className="mt-9 h-px w-16 bg-white/20" />

        <h1 className="mt-8 font-editorial italic text-5xl sm:text-6xl leading-[1.05] text-white">
          Thank you for visiting.
        </h1>

        <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.7] text-white/65 max-w-md">
          Whenever you&apos;re ready to build calm, modern software for your
          business, we&apos;re one message away.
        </p>

        <div className="mt-9 flex items-center justify-center gap-3">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 hover:bg-white hover:text-[#0B0B11] transition-all"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.7} />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 hover:bg-white hover:text-[#0B0B11] transition-all"
          >
            <Mail className="w-4 h-4" strokeWidth={1.7} />
          </a>
          <a
            href={siteConfig.phoneHref}
            aria-label="Phone"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.06] text-white/85 hover:bg-white hover:text-[#0B0B11] transition-all"
          >
            <Phone className="w-4 h-4" strokeWidth={1.7} />
          </a>
        </div>

        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-[13.5px] font-medium text-[#0B0B11] hover:bg-white/90 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return home</span>
        </Link>

        <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-white/35">
          {siteConfig.location}
        </p>
      </div>
    </main>
  );
}
