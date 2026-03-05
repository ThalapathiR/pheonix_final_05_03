import { TrendingUp, Target, Layers, Shield } from "lucide-react";
import sectionImg from "@/assets/section-executive.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const ExecutiveSummary = () => {
  const highlights = [
    { icon: TrendingUp, title: "First-of-its-Kind", description: "Replicates the full luxury cruise wellness experience — at an everyday gym price." },
    { icon: Target, title: "Scalable", description: "Replicable model ready for franchise expansion across Tier 1 & 2 cities." },
    { icon: Layers, title: "High-Margin", description: "Multiple revenue streams with premium wellness service add-ons." },
    { icon: Shield, title: "Resilient", description: "Health & wellness spending remains strong across economic cycles." },
  ];

  return (
    <section id="executive-summary" className="section-padding bg-black texture-grain" aria-labelledby="exec-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="relative w-full h-[32rem] mb-24 overflow-hidden border border-white/10 diagonal-cut group">
            <img src={sectionImg} alt="Premium Gym interior" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-4xl">
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">Executive Summary</span>
                <h2 id="exec-heading" className="font-display text-6xl md:text-9xl text-white leading-[0.85] uppercase tracking-tighter mb-8 font-black">
                  THE INVESTMENT<br /><span className="text-primary">OPPORTUNITY</span>
                </h2>
                <div className="inline-block bg-primary text-black px-6 py-2 font-display font-black uppercase tracking-widest text-xs">
                  Confidential — For Investor Review Only
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-32 h-32 stripe-diagonal opacity-20" />
          </div>
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <RevealSection direction="left" delay={100}>
            <div className="space-y-8">
              <div className="border-l-4 border-primary pl-8">
                <p className="text-xl text-white font-display font-black uppercase tracking-tight leading-tight mb-4">
                  Bridging the Luxury Gap
                </p>
                <p className="text-white/60 font-body leading-relaxed text-base">
                  The global wellness industry is valued at over USD 5.6 trillion. Yet, in India, world-class experiences are locked behind luxury hotels and cruise ships — inaccessible to the everyday consumer.
                </p>
              </div>
              <p className="text-white/60 font-body leading-relaxed text-base">
                This venture bridges that gap. We are building a fully integrated Gym, Fitness & Wellness Centre that combines high-performance fitness infrastructure with the complete range of therapeutic and restorative wellness services found only on premium international cruise ships.
              </p>
              <div className="bg-white/5 border border-white/10 p-10 diagonal-cut">
                <p className="text-primary font-display font-black text-2xl uppercase tracking-tighter mb-4 italic">
                  NOT A GYM. A DESTINATION.
                </p>
                <p className="text-white/70 font-body text-base leading-relaxed">
                  A daily lifestyle experience where members train, heal, restore, and thrive under one roof. India's first cruise-level wellness experience — on land.
                </p>
              </div>
            </div>
          </RevealSection>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <RevealSection key={item.title} direction="up" delay={index * 120}>
                <article className="bg-white/5 border border-white/10 p-8 hover:border-primary transition-all group h-full">
                  <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                    <item.icon className="w-8 h-8 text-primary group-hover:text-black" />
                  </div>
                  <h3 className="font-display text-2xl text-white mb-4 uppercase font-black tracking-tight">{item.title}</h3>
                  <p className="text-white/40 font-body text-sm leading-relaxed">{item.description}</p>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutiveSummary;
