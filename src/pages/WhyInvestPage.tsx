import Navbar from "@/components/Navbar";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import UniqueConceptSection from "@/components/UniqueConceptSection";
import WhyInvestSection from "@/components/WhyInvestSection";
import RevenueSection from "@/components/RevenueSection";
import VisionSection from "@/components/VisionSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const WhyInvestPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24 space-y-0">
                <ExecutiveSummary />
                <UniqueConceptSection />
                <WhyInvestSection />
                <RevenueSection />
                <VisionSection />
            </main>
            <Footer />
        </div>
    );
};

export default WhyInvestPage;

