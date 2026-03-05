import Navbar from "@/components/Navbar";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import UniqueConceptSection from "@/components/UniqueConceptSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const ExecutiveSummaryPage = () => {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                <ExecutiveSummary />
                <UniqueConceptSection />
            </main>
            <Footer />
        </div>
    );
};

export default ExecutiveSummaryPage;

