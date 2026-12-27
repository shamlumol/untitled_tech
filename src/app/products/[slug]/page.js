import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ProductDetailContent from "@/components/ProductDetailContent";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { getProductBySlug, products } from "@/data/products";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: `Not Found — ${siteConfig.name}` };
  }
  return {
    title: `${product.name} — ${siteConfig.name}`,
    description: product.summary,
    openGraph: {
      title: `${product.name} — ${siteConfig.name}`,
      description: product.summary,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — ${siteConfig.name}`,
      description: product.summary,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Navbar isDetailPage />
      <ProductDetailContent product={product} />
      <ContactSection defaultProduct={product.slug} />
      <Footer />
    </>
  );
}
