import { ArrowRight, Dumbbell, HeartPulse, Droplet } from "lucide-react";
import equipmentImg from "@/assets/imported-equipment.png";
import saunaImg from "@/assets/steam-sauna.png";
import cardioImg from "@/assets/cardio-zone.png";
import { RevealSection } from "@/hooks/useScrollReveal";

const HomeFacilitiesPreview = () => {
    const previewFacilities = [
        {
            icon: Dumbbell,
            title: "Elite Iron Zone",
            image: equipmentImg,
            colSpan: "lg:col-span-6"
        },
        {
            icon: HeartPulse,
            title: "Cardio Arena",
            image: cardioImg,
            colSpan: "lg:col-span-3"
        },
        {
            icon: Droplet,
            title: "Thermal Suites",
            image: saunaImg,
            colSpan: "lg:col-span-3"
        }
    ];

    return (
        <section className="py-24 bg-black relative overflow-hidden">
            <div className="container-max mx-auto px-4 z-10 relative">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl animate-fade-in-up">
                        <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                            World-Class Spaces
                        </span>
                        <h2 className="font-display text-4xl md:text-6xl text-white uppercase font-black tracking-tight leading-none">
                            Premium <span className="text-white/40 text-stroke">Facilities</span>
                        </h2>
                    </div>

                    <a href="/facilities" className="inline-flex items-center gap-2 group text-white hover:text-primary transition-colors font-display font-bold uppercase tracking-wider text-sm">
                        Explore All Spaces
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 h-[30rem]">
                    {previewFacilities.map((fac, i) => (
                        <RevealSection key={fac.title} direction="up" delay={i * 100} className={`h-full w-full ${fac.colSpan}`}>
                            <a
                                href="/facilities"
                                className={`group relative overflow-hidden rounded-2xl flex flex-col justify-end p-8 border border-white/5 hover:border-primary/50 transition-all duration-700 w-full h-full block`}
                            >
                                {/* Background Image */}
                                <img
                                    src={fac.image}
                                    alt={fac.title}
                                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-[1s]"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                                <div className="relative z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="w-12 h-12 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center mb-4 group-hover:border-primary/50 group-hover:bg-primary/20 transition-colors">
                                        <fac.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <h3 className="font-display text-2xl md:text-3xl font-black text-white uppercase tracking-tight group-hover:text-primary transition-colors">
                                        {fac.title}
                                    </h3>
                                </div>
                            </a>
                        </RevealSection>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HomeFacilitiesPreview;
