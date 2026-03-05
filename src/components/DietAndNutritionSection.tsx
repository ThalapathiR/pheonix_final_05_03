import { Apple, Coffee, ClipboardList, ShieldCheck } from "lucide-react";
import sectionBg from "@/assets/hero-bg.jpg"; // Placeholder luxury background

const DietAndNutritionSection = () => {
    const nutritionFeatures = [
        {
            icon: ClipboardList,
            title: "Clinical Dietitians On-Site",
            desc: "Get personalized meal plans based on clinical-grade body composition tracking and specific fitness goals.",
        },
        {
            icon: Apple,
            title: "Tailored Diet Plans",
            desc: "Whether you need Keto, High-Protein, Vegan, or a specialized fat-loss protocol, our experts design what works for your body.",
        },
        {
            icon: Coffee,
            title: "Elite Nutrition Bar",
            desc: "Exclusive access to post-workout protein shakes, organic energy bars, pre-workout blends, and recovery hydration.",
        },
        {
            icon: ShieldCheck,
            title: "Certified Supplements",
            desc: "We stock only authentic, lab-tested, premium quality supplements to support your elite transformation safely.",
        },
    ];

    return (
        <section id="nutrition" className="section-padding bg-background relative overflow-hidden texture-grain" aria-labelledby="nutrition-heading">
            <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container-max mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    <div className="order-2 lg:order-1 relative h-[600px] rounded-[2rem] overflow-hidden border border-white/5 animate-fade-in group">
                        <img src={sectionBg} alt="Phoenix Gym Elite Nutrition Bar" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                        <div className="absolute bottom-10 left-10 right-10 p-8 rounded-2xl bg-card/60 backdrop-blur-md border border-white/10 shadow-xl">
                            <div className="flex items-center gap-4 mb-4">
                                <Coffee className="w-8 h-8 text-primary shadow-glow-primary rounded-full" />
                                <h4 className="font-display text-3xl text-foreground">Fuel Your Greatness</h4>
                            </div>
                            <p className="font-body text-sm text-muted-foreground leading-relaxed">
                                Fitness happens on the floor, but transformation happens in the kitchen. Our Elite Nutrition Bar provides everything you need the moment you finish your set.
                            </p>
                        </div>
                    </div>

                    <div className="order-1 lg:order-2 space-y-8 animate-fade-in-up">
                        <div>
                            <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block font-bold">
                                Elite Fueling
                            </span>
                            <h2 id="nutrition-heading" className="font-display text-4xl md:text-5xl lg:text-7xl text-foreground leading-tight drop-shadow-md">
                                DIET & <span className="text-primary">NUTRITION</span>
                            </h2>
                        </div>

                        <p className="text-lg text-muted-foreground font-body leading-relaxed">
                            We leave nothing to guesswork. Our dedicated on-site dietitians ensure your macronutrient intake perfectly aligns with your output, accelerating your path to peak performance.
                        </p>

                        <div className="grid sm:grid-cols-2 gap-8 pt-6">
                            {nutritionFeatures.map((feat, i) => (
                                <div key={feat.title} className="flex flex-col gap-3 group" style={{ animationDelay: `${i * 100}ms` }}>
                                    <div className="w-14 h-14 rounded-full bg-background border border-primary/20 flex items-center justify-center flex-shrink-0 shadow-glow-secondary group-hover:border-primary/50 transition-colors">
                                        <feat.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-display text-2xl text-foreground mb-2">{feat.title}</h3>
                                        <p className="text-sm font-body text-muted-foreground leading-relaxed">{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default DietAndNutritionSection;
