import Navbar from "@/components/Navbar";
import FitnessServicesSection from "@/components/FitnessServicesSection";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const WorkoutsPage = () => {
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

export default WorkoutsPage;
