import { ArrowRight } from "lucide-react";
import headStrengthImg from "@/assets/trainers/head-strength.png";
import ptImg from "@/assets/trainers/personal-trainer.png";
import functionalImg from "@/assets/trainers/functional-fitness.png";
import { RevealSection } from "@/hooks/useScrollReveal";

const HomeTrainersPreview = () => {
    const previewTrainers = [
        {
            name: "MARCUS V.",
            role: "Head Strength Coach",
            image: headStrengthImg,
        },
        {
            name: "SARAH J.",
            role: "Elite Functional Trainer",
            image: functionalImg,
        },
        {
            name: "DAVID L.",
            role: "Personal Training Director",
            image: ptImg,
        }
    ];

    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            <div className="container-max mx-auto px-4 z-10 relative">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div className="max-w-2xl animate-fade-in-up">
                        <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                            Expert Guidance
                        </span>
                        <h2 className="font-display text-4xl md:text-6xl text-white uppercase font-black tracking-tight leading-none">
                            Elite <span className="text-white/40 text-stroke">Trainers</span>
                        </h2>
                    </div>

                    <a href="/trainers" className="inline-flex items-center gap-2 group text-white hover:text-primary transition-colors font-display font-bold uppercase tracking-wider text-sm">
                        Meet the Full Team
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {previewTrainers.map((trainer, index) => (
                        <RevealSection key={index} direction="up" delay={index * 100}>
                            <a
                                href="/trainers"
                                className="group relative overflow-hidden bg-black border border-white/10 rounded-2xl h-[24rem] transition-all duration-500 hover:border-primary/50 flex items-end p-6 block"
                            >
                                {/* Image Background */}
                                <img
                                    src={trainer.image}
                                    alt={trainer.name}
                                    className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-700"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />

                                <div className="relative z-10 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight mb-1 group-hover:text-primary transition-colors">
                                        {trainer.name}
                                    </h3>
                                    <p className="text-xs font-body uppercase tracking-[0.2em] text-zinc-400 font-bold">
                                        {trainer.role}
                                    </p>
                                </div>
                            </a>
                        </RevealSection>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default HomeTrainersPreview;
