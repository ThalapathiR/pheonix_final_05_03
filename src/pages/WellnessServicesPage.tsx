import Navbar from "@/components/Navbar";
import WellnessServicesSection from "@/components/WellnessServicesSection";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const WellnessServicesPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <WellnessServicesSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default WellnessServicesPage;
