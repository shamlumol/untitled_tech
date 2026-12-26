import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar isDetailPage />
      <main className="px-4 py-28 text-center">
        <div className="glass-strong mx-auto max-w-md rounded-[2rem] p-10">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-ink-muted">
            404
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-ink">
            Page not found
          </h1>
          <p className="mt-3 text-[15px] text-ink-secondary">
            The page you&apos;re looking for doesn&apos;t exist or has moved.
          </p>
          <Link
            href="/"
            className="btn-sheen mt-8 inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-white transition-all hover:bg-ink/90"
          >
            Return home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
