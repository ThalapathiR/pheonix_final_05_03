import { TrendingUp, Crosshair, Layers, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import WhyPreferModal from "@/components/WhyPreferModal";
import { RevealSection } from "@/hooks/useScrollReveal";

const WhyInvestSection = () => {
  const [modalOpen, setModalOpen] = useState(false);

  const reasons = [
    {
      icon: TrendingUp,
      title: "Market Opportunity",
      desc: "India's fitness & wellness market is projected to cross USD 30 billion by 2030. Urban consumers are spending more on health than ever before.",
      num: "01",
    },
    {
      icon: Crosshair,
      title: "No Direct Competition",
      desc: "No existing gym or wellness centre in India offers the complete cruise-level stack. This is a blue ocean positioning with massive first-mover advantage.",
      num: "02",
    },
    {
      icon: Layers,
      title: "Multiple Revenue Streams",
      desc: "10+ revenue lines — memberships, wellness add-ons, specialist services, retail, B2B contracts, and ticketed events.",
      num: "03",
    },
    {
      icon: Rocket,
      title: "Scalable & Replicable",
      desc: "Once operational, the model can be franchised across Tier 1 & 2 cities. A single successful centre validates the national expansion blueprint.",
      num: "04",
    },
  ];

  return (
    <>
      <section id="why-invest" className="section-padding bg-black texture-grain" aria-labelledby="invest-heading">
        <div className="container-max mx-auto">
          <RevealSection direction="up">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 border-b-2 border-white/10 pb-16">
              <div>
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">The Case for Investment</span>
                <h2 id="invest-heading" className="font-display text-7xl md:text-9xl text-white leading-[0.8] uppercase tracking-tighter font-black">
                  WHY<br /><span className="text-primary">INVEST</span>
                </h2>
              </div>
              <p className="text-white/50 font-body max-w-md text-lg leading-relaxed italic">
                A first-of-its-kind opportunity in India's booming wellness sector. Scalable. High-margin. Recession-resilient.
              </p>
            </div>
          </RevealSection>

          <div className="grid md:grid-cols-2 gap-8 mb-32">
            {reasons.map((r, i) => (
              <RevealSection key={r.title} direction="up" delay={i * 100}>
                <article className="bg-white/5 border border-white/10 p-12 diagonal-cut hover:border-primary transition-all group h-full">
                  <div className="flex items-start gap-8">
                    <span className="font-display text-6xl text-primary/10 group-hover:text-primary transition-colors leading-none font-black flex-shrink-0">{r.num}</span>
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <r.icon className="w-6 h-6 text-primary" />
                        <h3 className="font-display text-3xl text-white uppercase font-black tracking-tight group-hover:text-primary transition-colors">{r.title}</h3>
                      </div>
                      <p className="text-white/50 font-body text-base leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>

          <RevealSection direction="scale" delay={200}>
            <div className="bg-primary/5 border-2 border-primary/20 p-20 text-center relative overflow-hidden diagonal-cut">
              <div className="absolute top-0 right-0 w-40 h-40 stripe-diagonal opacity-10" />

              <h3 className="font-display text-5xl md:text-8xl text-white mb-8 leading-none uppercase tracking-tighter font-black">
                LET'S BUILD THIS<br /><span className="text-primary">TOGETHER.</span>
              </h3>
              <p className="text-white/70 font-display text-2xl uppercase tracking-tighter mb-12 max-w-2xl mx-auto font-black italic">
                "This is not just a gym. This is India's first complete land-based cruise wellness experience."
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Button
                  className="h-20 px-12 bg-primary text-black font-display font-black uppercase tracking-widest text-xl hover:bg-white transition-all transform hover:scale-105 diagonal-cut"
                  onClick={() => setModalOpen(true)}
                >
                  Why Prefer Us?
                </Button>
                <Button
                  variant="outline"
                  className="h-20 px-12 border-2 border-white text-white font-display font-black uppercase tracking-widest text-xl hover:bg-white hover:text-black transition-all diagonal-cut"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get in Touch →
                </Button>
              </div>

              <p className="text-[10px] text-white/20 font-display mt-16 uppercase tracking-[0.5em] font-black">
                Confidential Investor Document — All Rights Reserved.
              </p>
            </div>
          </RevealSection>
        </div>
      </section>

      <WhyPreferModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default WhyInvestSection;
