import Navbar from "@/components/Navbar";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import TrainersSection from "@/components/TrainersSection";
import { RevealSection } from "@/hooks/useScrollReveal";

const TrainerPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <TrainersSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default TrainerPage;
