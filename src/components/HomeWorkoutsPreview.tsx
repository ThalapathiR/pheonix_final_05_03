import { ArrowRight, PlayCircle, Activity } from "lucide-react";
import heroWorkoutImg from "@/assets/hero-workout-library.png";
import { RevealSection } from "@/hooks/useScrollReveal";

const HomeWorkoutsPreview = () => {
    return (
        <section className="py-24 bg-black relative overflow-hidden">
            <div className="container-max mx-auto px-4 z-10 relative">

                <RevealSection direction="up" delay={100}>
                    <div className="bg-zinc-950/50 border border-white/5 rounded-[2rem] overflow-hidden flex flex-col lg:flex-row group">
                        {/* Content Side */}
                        <div className="lg:w-1/2 p-8 md:p-16 flex flex-col justify-center relative">
                            {/* Glow effect */}
                            <div className="absolute top-0 left-0 w-full h-full bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                            <div className="relative z-10">
                                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                                    Digital Access
                                </span>
                                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white uppercase font-black tracking-tight leading-none mb-6">
                                    Phoenix <span className="text-white/40 text-stroke">Workout Library</span>
                                </h2>
                                <p className="text-zinc-400 font-body text-lg leading-relaxed mb-10 max-w-xl">
                                    Access hundreds of premium, professionally programmed workouts anywhere, anytime. From high-intensity circuits to specialized lifting routines, our digital library brings the Phoenix experience to you.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href="/workout-library" className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-primary text-black font-black text-sm hover:scale-105 active:scale-95 transition-transform uppercase tracking-[0.1em] font-body hover:bg-white">
                                        <PlayCircle className="w-5 h-5" />
                                        Explore Library
                                    </a>
                                    <a href="/fitness-services" className="inline-flex items-center justify-center gap-2 h-14 px-8 rounded-full bg-transparent border border-white/20 text-white font-bold text-sm hover:border-white hover:bg-white/5 transition-colors uppercase tracking-[0.1em] font-body">
                                        <Activity className="w-5 h-5 opacity-50" />
                                        All Services
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Image Side */}
                        <div className="lg:w-1/2 relative min-h-[400px]">
                            <img
                                src={heroWorkoutImg}
                                alt="Workout Library"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-[1.5s]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent lg:block hidden" />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent lg:hidden block" />
                        </div>
                    </div>
                </RevealSection>

            </div>
        </section>
    );
};

export default HomeWorkoutsPreview;
