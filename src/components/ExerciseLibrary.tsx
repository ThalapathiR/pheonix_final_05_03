import { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ExerciseCard, Exercise } from "./ExerciseCard";
import exercisesData from "@/data/exercises.json";

const ITEMS_PER_PAGE = 12;

const categories = [
    "abs", "biceps", "triceps", "pectorals", "delts", "lats", "upper back",
    "quads", "hamstrings", "glutes", "calves", "forearms", "cardiovascular system"
];

import heroImg from "@/assets/hero-workout-library.png";

const ExerciseLibrary = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>("abs");
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const allExercises = useMemo(() => {
        const data = exercisesData as Record<string, Exercise[]>;
        let filtered = data[selectedCategory] || [];

        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(ex =>
                ex.name.toLowerCase().includes(query) ||
                ex.target.toLowerCase().includes(query) ||
                ex.equipment.toLowerCase().includes(query)
            );
        }

        return filtered;
    }, [selectedCategory, searchQuery]);

    const totalPages = Math.ceil(allExercises.length / ITEMS_PER_PAGE);
    const currentExercises = allExercises.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section className="bg-background texture-grain">
            {/* NEW HERO SECTION */}
            <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden border-b border-primary/20">
                <img
                    src={heroImg}
                    alt="Elite Workout Library"
                    className="w-full h-full object-cover scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-0 bg-black/40" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <div className="max-w-5xl animate-fade-in">
                        <span className="text-primary font-display font-bold uppercase tracking-[0.5em] mb-6 block drop-shadow-glow">Archives</span>
                        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white font-black uppercase tracking-tighter mb-8 italic leading-[0.85]">
                            Workout <span className="text-primary">Library</span>
                        </h1>

                        <div className="flex flex-col items-center gap-6 mt-12">
                            <div className="h-px w-24 bg-primary/50" />
                            <div className="space-y-4">
                                <p className="text-white text-xl md:text-3xl font-display font-black uppercase italic tracking-wider">
                                    "Discipline is the bridge between goals and accomplishment."
                                </p>
                                <p className="text-primary/70 text-sm md:text-base font-body tracking-[0.3em] uppercase font-bold">
                                    Every representation matters. Every drop of sweat tells a story.
                                </p>
                            </div>
                            <div className="h-px w-24 bg-primary/50" />
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
                    <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent" />
                </div>
            </div>

            <div className="container-max mx-auto px-4 md:px-8 py-24">

                {/* Search and Filters */}
                <div className="flex flex-col gap-8 mb-12">
                    <div className="relative max-w-2xl mx-auto w-full">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
                        <Input
                            type="text"
                            placeholder="Search exercise, muscle, or equipment..."
                            className="w-full bg-white/5 border-white/10 h-16 pl-14 rounded-none diagonal-cut focus:border-primary/50 text-xl font-display uppercase tracking-widest placeholder:text-white/20"
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery("")}
                                className="absolute right-6 top-1/2 -translate-y-1/2 text-white/40 hover:text-primary transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => {
                                    setSelectedCategory(cat);
                                    setCurrentPage(1);
                                }}
                                className={`px-6 py-2 uppercase font-display font-bold tracking-widest text-xs transition-all duration-300 diagonal-cut border ${selectedCategory === cat
                                    ? "bg-primary text-black border-primary shadow-glow-primary"
                                    : "bg-transparent text-white/60 border-white/10 hover:border-primary/40 hover:text-primary"
                                    }`}
                            >
                                {cat.replace("system", "")}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results Info */}
                <div className="flex justify-between items-end mb-8 border-b border-primary/20 pb-4">
                    <p className="font-display text-primary uppercase tracking-[0.2em] font-black text-sm">
                        Showing {allExercises.length} results in <span className="text-white">"{selectedCategory}"</span>
                    </p>
                    <div className="flex items-center gap-2 text-white/40 font-display text-xs uppercase tracking-widest">
                        <span>Page {currentPage} of {totalPages || 1}</span>
                    </div>
                </div>

                {/* Grid */}
                {currentExercises.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
                        {currentExercises.map((ex, i) => (
                            <div
                                key={ex.id}
                                className="animate-fade-in-up"
                                style={{ animationDelay: `${(i % 12) * 50}ms` }}
                            >
                                <ExerciseCard exercise={ex} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-32 text-center border-2 border-dashed border-white/5 rounded-[2rem]">
                        <p className="font-display text-2xl text-white/40 uppercase tracking-widest">No exercises found matches your search.</p>
                    </div>
                )}

                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 py-8">
                        <Button
                            variant="outline"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="border-white/10 hover:border-primary/50 text-white rounded-none diagonal-cut h-12 w-12 p-0"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </Button>

                        <div className="flex gap-2">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum = currentPage;
                                if (currentPage <= 3) pageNum = i + 1;
                                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                                else pageNum = currentPage - 2 + i;

                                if (pageNum <= 0 || pageNum > totalPages) return null;

                                return (
                                    <Button
                                        key={pageNum}
                                        variant={currentPage === pageNum ? "default" : "outline"}
                                        onClick={() => handlePageChange(pageNum)}
                                        className={`rounded-none diagonal-cut h-12 w-12 font-display text-lg font-black ${currentPage === pageNum ? "bg-primary text-black" : "border-white/10 text-white hover:text-primary hover:border-primary/40"
                                            }`}
                                    >
                                        {pageNum}
                                    </Button>
                                );
                            })}
                        </div>

                        <Button
                            variant="outline"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="border-white/10 hover:border-primary/50 text-white rounded-none diagonal-cut h-12 w-12 p-0"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ExerciseLibrary;
