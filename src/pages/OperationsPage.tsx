import Navbar from "@/components/Navbar";
import OperationsSection from "@/components/OperationsSection";
import MarketOutreachSection from "@/components/MarketOutreachSection";
import EngagementSection from "@/components/EngagementSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const OperationsPage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                <OperationsSection />
                <MarketOutreachSection />
                <EngagementSection />
            </main>
            <Footer />
        </div>
    );
};

export default OperationsPage;

