import Navbar from "@/components/Navbar";
import RevenueSection from "@/components/RevenueSection";
import VisionSection from "@/components/VisionSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const RevenuePage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                <RevenueSection />
                <VisionSection />
            </main>
            <Footer />
        </div>
    );
};

export default RevenuePage;

