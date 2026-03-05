import { Star, ShieldCheck, Zap, Trophy, Users, Heart } from "lucide-react";

const WhyPreferSection = () => {
    const advantages = [
        {
            icon: ShieldCheck,
            title: "Clinical Precision",
            desc: "We use medical-grade scanning technology to track every gram of muscle and fat."
        },
        {
            icon: Zap,
            title: "Imported Iron",
            desc: "Our floor is stacked with 100% imported gear from the world's leading manufacturers."
        },
        {
            icon: Trophy,
            title: "Elite Culture",
            desc: "Join a community of dedicated athletes focused on one thing: results."
        },
        {
            icon: Users,
            title: "Certified Core",
            desc: "Train with master coaches certified by ISSA and NASM for guaranteed success."
        },
        {
            icon: Heart,
            title: "Recovery Suite",
            desc: "Full spa, steam, sauna, and massage therapy to ensure you recover as hard as you train."
        },
        {
            icon: Star,
            title: "24/7 Access",
            desc: "The grind never stops. Train anytime with secure, round-the-clock facility access."
        }
    ];

    return (
        <section className="section-padding bg-black border-y-2 border-primary/20 texture-grain">
            <div className="container-max mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                        The Phoenix Advantage
                    </span>
                    <h2 className="font-display text-5xl md:text-7xl text-white font-black leading-tight mb-6 uppercase tracking-tighter">
                        WHY PREFER <span className="text-primary">US?</span>
                    </h2>
                    <p className="text-lg text-white/60 font-body">
                        We've redefined the fitness experience. Here's why we're the only choice for those who demand excellence.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {advantages.map((adv, i) => (
                        <div key={adv.title} className="flex gap-6 group hover:translate-x-2 transition-transform duration-300">
                            <div className="w-16 h-16 bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 diagonal-cut group-hover:bg-primary transition-colors">
                                <adv.icon className="w-8 h-8 text-primary group-hover:text-black" />
                            </div>
                            <div>
                                <h3 className="font-display text-2xl text-white mb-2 uppercase font-black tracking-tight">{adv.title}</h3>
                                <p className="text-white/50 font-body text-sm leading-relaxed">
                                    {adv.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyPreferSection;
