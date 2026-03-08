import { useEffect } from "react";
import NavigationBar from "@/components/NavigationBar";
import HeroSection from "@/components/HeroSection";
import TailoringSection from "@/components/TailoringSection";
import CollectionsSection from "@/components/CollectionsSection";
import ParallaxQuoteSection from "@/components/ParallaxQuoteSection";
import ProductsSection from "@/components/ProductsSection";
import LuxuryParallaxSection from "@/components/LuxuryParallaxSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  useEffect(() => {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="overflow-x-hidden">
      <NavigationBar />
      <HeroSection />
      <TailoringSection />
      <CollectionsSection />
      <ParallaxQuoteSection />
      <ProductsSection />
      <LuxuryParallaxSection />
      <TestimonialsSection />
      <ContactSection />
      <FooterSection />
    </div>
  );
};

export default Index;
