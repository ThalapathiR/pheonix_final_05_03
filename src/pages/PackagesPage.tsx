import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const PackagesPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <PricingSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default PackagesPage;
