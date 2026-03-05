import Navbar from "@/components/Navbar";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import FitnessServicesSection from "@/components/FitnessServicesSection";
import { RevealSection } from "@/hooks/useScrollReveal";

const FitnessServicesPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <FitnessServicesSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default FitnessServicesPage;
