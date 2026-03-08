import { useEffect } from "react";
import NavigationBar from "@/components/NavigationBar";
import HeroSection from "@/components/HeroSection";
import CollectionsSection from "@/components/CollectionsSection";
import ParallaxQuoteSection from "@/components/ParallaxQuoteSection";
import ProductsSection from "@/components/ProductsSection";
import LuxuryParallaxSection from "@/components/LuxuryParallaxSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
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
