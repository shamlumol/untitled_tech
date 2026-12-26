import HomeHeaderWithLoader from "@/components/HomeHeaderWithLoader";
import SectionRail from "@/components/SectionRail";
import Hero from "@/components/Hero";
import ProductCarousel from "@/components/ProductCarousel";
import ElasticLine from "@/components/ElasticLine";
import VelocityMarquee from "@/components/VelocityMarquee";
import ScrollAperture from "@/components/ScrollAperture";
import StorySection from "@/components/StorySection";
import CraftParallaxBand from "@/components/CraftParallaxBand";
import IndustrySwitcher from "@/components/IndustrySwitcher";
import ClientVoices from "@/components/ClientVoices";
import FaqAccordion from "@/components/FaqAccordion";
import ContactSection from "@/components/ContactSection";
import SpotlightStatement from "@/components/SpotlightStatement";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <HomeHeaderWithLoader />
      <SectionRail />
      <main>
        <Hero />
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 -my-6 relative z-20">
          <ElasticLine />
        </div>
        <ProductCarousel />
        <VelocityMarquee />
        <ScrollAperture />
        <StorySection />
        <CraftParallaxBand />
        <IndustrySwitcher />
        <ClientVoices />
        <FaqAccordion />
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-12 -my-6 relative z-20">
          <ElasticLine />
        </div>
        <ContactSection defaultProduct="crm" />
        <SpotlightStatement />
      </main>
      <Footer />
    </>
  );
}
