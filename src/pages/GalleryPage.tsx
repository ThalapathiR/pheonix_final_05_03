import Navbar from "@/components/Navbar";
import GallerySection from "@/components/GallerySection";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const GalleryPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <GallerySection />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default GalleryPage;
