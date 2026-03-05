import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const AboutPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <AboutSection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;
