import Navbar from "@/components/Navbar";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import DigitalTrackingSection from "@/components/DigitalTrackingSection";
import NutritionGuidanceSection from "@/components/NutritionGuidanceSection";
import { RevealSection } from "@/hooks/useScrollReveal";

const NutritionTrackingPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <NutritionGuidanceSection />
                <DigitalTrackingSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default NutritionTrackingPage;
