import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import HomeFacilitiesPreview from "@/components/HomeFacilitiesPreview";
import HomeWorkoutsPreview from "@/components/HomeWorkoutsPreview";
import HomeTrainersPreview from "@/components/HomeTrainersPreview";
import HomeNutritionPreview from "@/components/HomeNutritionPreview";
import HomeInvestmentPreview from "@/components/HomeInvestmentPreview";
import TestimonialsSection from "@/components/TestimonialsSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const Index = () => {
  return (
    <main className="min-h-screen bg-transparent">
      <Navbar />
      <HeroSection />

      {/* High-level concept */}
      <AboutSection />

      {/* Miniaturized Core Sections */}
      <HomeFacilitiesPreview />
      <HomeWorkoutsPreview />
      <HomeTrainersPreview />
      <HomeNutritionPreview />

      {/* Business & Partnership */}
      <HomeInvestmentPreview />

      {/* Social Proof & Footer */}
      <TestimonialsSection />
      <Footer />
    </main>
  );
};

export default Index;
