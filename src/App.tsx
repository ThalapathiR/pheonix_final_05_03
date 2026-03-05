import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ExecutiveSummaryPage from "./pages/ExecutiveSummaryPage";
import WellnessServicesPage from "./pages/WellnessServicesPage";
import FitnessServicesPage from "./pages/FitnessServicesPage";
import OperationsPage from "./pages/OperationsPage";
import RevenuePage from "./pages/RevenuePage";
import WhyInvestPage from "./pages/WhyInvestPage";

import OffersPage from "./pages/OffersPage";
import TrainerPage from "./pages/TrainerPage";
import PackagesPage from "./pages/PackagesPage";
import EnquiryPage from "./pages/EnquiryPage";
import BookClassPage from "./pages/BookClassPage";
import PTContractPage from "./pages/PTContractPage";
import PARQPage from "./pages/PARQPage";
import TrialWaiverPage from "./pages/TrialWaiverPage";
import AboutPage from "./pages/AboutPage";
import FacilitiesPage from "./pages/FacilitiesPage";
import NutritionTrackingPage from "./pages/NutritionTrackingPage";
import GalleryPage from "./pages/GalleryPage";
import ContactPage from "./pages/ContactPage";
import WorkoutsPage from "./pages/WorkoutsPage";
import WorkoutLibraryPage from "./pages/WorkoutLibraryPage";
import ProgramDetailsPage from "./pages/ProgramDetailsPage";
import gymPatternImg from "@/assets/gym_pattern_bg.png";
import ScrollToTop from "@/components/ScrollToTop";
import { FloatingSocials } from "@/components/FloatingSocials";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        {/* Global Pattern Background */}
        <div className="fixed inset-0 w-full h-full z-[-1] overflow-hidden bg-zinc-950 pointer-events-none">
          <div
            className="absolute inset-0 opacity-40 mix-blend-screen"
            style={{
              backgroundImage: `url(${gymPatternImg})`,
              backgroundSize: '400px',
              backgroundRepeat: 'repeat',
              backgroundPosition: 'center',
              filter: 'invert(1)'
            }}
          />
          {/* subtle gradient overlay to ensure text remains readable */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/70 to-black/90" />
        </div>

        <BrowserRouter>
          <ScrollToTop />
          <FloatingSocials />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/executive-summary" element={<ExecutiveSummaryPage />} />
            <Route path="/wellness-services" element={<WellnessServicesPage />} />
            <Route path="/fitness-services" element={<FitnessServicesPage />} />
            <Route path="/operations" element={<OperationsPage />} />
            <Route path="/revenue" element={<RevenuePage />} />
            <Route path="/why-invest" element={<WhyInvestPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/trainers" element={<TrainerPage />} />
            <Route path="/packages" element={<PackagesPage />} />
            <Route path="/enquiry" element={<EnquiryPage />} />
            <Route path="/book-class" element={<BookClassPage />} />
            <Route path="/pt-contract" element={<PTContractPage />} />
            <Route path="/parq" element={<PARQPage />} />
            <Route path="/trial-waiver" element={<TrialWaiverPage />} />
            <Route path="/workouts" element={<WorkoutsPage />} />
            <Route path="/workout-library" element={<WorkoutLibraryPage />} />
            <Route path="/programs/:programId" element={<ProgramDetailsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/facilities" element={<FacilitiesPage />} />
            <Route path="/nutrition" element={<NutritionTrackingPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Admin Routes */}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

