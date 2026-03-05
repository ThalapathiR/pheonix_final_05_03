import Navbar from "@/components/Navbar";
import FacilitiesEquipmentSection from "@/components/FacilitiesEquipmentSection";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const FacilitiesPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <FacilitiesEquipmentSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default FacilitiesPage;
