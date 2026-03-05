import { Apple, ArrowRight } from "lucide-react";
import nutritionImage from "@/assets/nutrition-guidance.png";
import { RevealSection } from "@/hooks/useScrollReveal";

const HomeNutritionPreview = () => {
    return (
        <section className="py-24 bg-black relative overflow-hidden border-t border-white/5">
            <div className="container-max mx-auto px-4 z-10 relative">

                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <RevealSection direction="left" className="lg:w-1/2 relative w-full group">
                        <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full group-hover:bg-primary/20 transition-colors duration-700 pointer-events-none" />
                        <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-video md:aspect-[4/3]">
                            <img
                                src={nutritionImage}
                                alt="Nutrition Guidance"
                                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[1s]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                            {/* Floating Badge */}
                            <div className="absolute bottom-6 left-6 bg-black/80 backdrop-blur-md rounded-xl p-4 border border-white/10 flex items-center gap-4 animate-fade-in-up">
                                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center border border-primary/50">
                                    <Apple className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <p className="text-white font-display font-black uppercase text-sm leading-none mb-1">Diet Plans</p>
                                    <p className="text-zinc-400 font-body text-xs">Tailored for your body</p>
                                </div>
                            </div>
                        </div>
                    </RevealSection>

                    {/* Content Side */}
                    <RevealSection direction="right" className="lg:w-1/2 md:pl-8">
                        <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                            Fuel Your Success
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white uppercase font-black tracking-tight leading-none mb-6">
                            Expert <span className="text-white/40 text-stroke">Nutrition</span>
                        </h2>

                        <div className="space-y-6 mb-10">
                            <p className="text-zinc-400 font-body text-lg leading-relaxed">
                                Training is only half the battle. At Phoenix Gym, we provide professional nutrition coaching and personalized diet plans to ensure your body is fueled correctly for maximum results.
                            </p>
                            <p className="text-zinc-400 font-body text-lg leading-relaxed">
                                Whether your goal is fat loss, muscle building, or athletic endurance, our certified nutritionists create sustainable strategies that fit your lifestyle.
                            </p>
                        </div>

                        <a href="/nutrition" className="inline-flex items-center gap-3 h-14 px-8 rounded-full bg-zinc-900 border border-white/10 text-white font-bold text-sm hover:border-primary/50 hover:bg-zinc-800 transition-colors uppercase tracking-[0.1em] font-body group">
                            View Nutrition Plans
                            <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                        </a>
                    </RevealSection>
                </div>

            </div>
        </section>
    );
};

export default HomeNutritionPreview;
