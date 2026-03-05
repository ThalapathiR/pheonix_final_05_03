import { ArrowRight, TrendingUp, Users, Target } from "lucide-react";
import gymInteriorImg from "@/assets/hero-bg.jpg"; // Re-using a high quality interior shot

const HomeInvestmentPreview = () => {
    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden border-t border-white/5">
            <div className="container-max mx-auto px-6 md:px-12 z-10 relative">

                <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                    {/* Content Side */}
                    <div className="lg:w-1/2 animate-fade-in-up">
                        <span className="flex items-center gap-3 text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            Partner With Us
                        </span>

                        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white uppercase font-black tracking-tight leading-[0.9] mb-8">
                            Investment <br />
                            <span className="text-white/40 text-stroke text-primary">Opportunity</span>
                        </h2>

                        <p className="text-zinc-400 font-body text-lg leading-relaxed mb-10 max-w-xl">
                            Phoenix Gym is redefining the fitness landscape. Join a proven, high-growth business model characterized by premium facilities, multiple revenue streams, and a deeply loyal community.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                            {/* Value points */}
                            <div className="bg-black border border-white/10 p-5 rounded-xl hover:border-primary/30 transition-colors">
                                <TrendingUp className="text-primary w-6 h-6 mb-3" />
                                <h4 className="text-white font-display font-bold uppercase tracking-wider mb-1">High ROI Model</h4>
                                <p className="text-zinc-500 text-sm font-body">Multiple specialized revenue streams beyond basic memberships.</p>
                            </div>
                            <div className="bg-black border border-white/10 p-5 rounded-xl hover:border-primary/30 transition-colors">
                                <Target className="text-primary w-6 h-6 mb-3" />
                                <h4 className="text-white font-display font-bold uppercase tracking-wider mb-1">Market Position</h4>
                                <p className="text-zinc-500 text-sm font-body">Dominating the premium, hardcore-aesthetic wellness niche.</p>
                            </div>
                        </div>

                        <a href="/why-invest" className="inline-flex items-center gap-3 h-14 px-8 rounded-full bg-primary text-black font-black text-sm hover:bg-white transition-colors uppercase tracking-[0.1em] font-body shadow-[0_0_30px_rgba(213,255,0,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                            View Investment Details
                            <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* Image/Stats Side */}
                    <div className="lg:w-1/2 relative w-full group">
                        {/* Glow Behind Image */}
                        <div className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full group-hover:bg-primary/20 transition-colors duration-700 pointer-events-none" />

                        <div className="relative rounded-2xl overflow-hidden border border-white/10 aspect-square md:aspect-[4/3]">
                            <img
                                src={gymInteriorImg}
                                alt="Phoenix Gym Facility"
                                className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[1s]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                            {/* Stat Card Overlay */}
                            <div className="absolute bottom-8 left-8 right-8 bg-black/80 backdrop-blur-md rounded-xl p-6 border border-white/10 animate-fade-in-up transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-zinc-400 font-display uppercase tracking-[0.2em] text-xs font-bold mb-1">Active Membership</p>
                                        <p className="text-white font-display font-black text-3xl">2,500+</p>
                                    </div>
                                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary/30">
                                        <Users className="text-primary w-6 h-6" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default HomeInvestmentPreview;
