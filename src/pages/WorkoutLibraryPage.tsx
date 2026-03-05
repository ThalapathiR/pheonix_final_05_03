import Navbar from "@/components/Navbar";
import ExerciseLibrary from "@/components/ExerciseLibrary";
import WhyPreferSection from "@/components/WhyPreferSection";
import Footer from "@/components/Footer";
import { RevealSection } from "@/hooks/useScrollReveal";

const WorkoutLibraryPage = () => {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <main className="pt-24">
                <ExerciseLibrary />
                <WhyPreferSection />
            </main>
            <Footer />
        </div>
    );
};

export default WorkoutLibraryPage;
