import { School, GraduationCap, Building2, Factory, ShoppingBag } from "lucide-react";
import sectionImg from "@/assets/section-market.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const MarketOutreachSection = () => {
  const channels = [
    { icon: School, title: "School Programmes", desc: "After-school fitness workshops, holiday camps, and student health programmes" },
    { icon: GraduationCap, title: "College Tie-ups", desc: "Semester packages, sports integration, and campus ambassador referral schemes" },
    { icon: Building2, title: "Clubs & Associations", desc: "Corporate wellness partnerships and group membership packages" },
    { icon: Factory, title: "Factories & Industries", desc: "Bulk employee wellness packages — occupational health is a growing mandate" },
    { icon: ShoppingBag, title: "Malls & Hubs", desc: "Pop-up events, fitness kiosks, and promotional activations in high-footfall zones" },
  ];

  return (
    <section id="market-outreach" className="section-padding bg-black texture-grain" aria-labelledby="outreach-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="relative w-full h-80 md:h-[28rem] mb-24 overflow-hidden diagonal-cut border-l-8 border-primary group">
            <img src={sectionImg} alt="Market Outreach" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-2xl">
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">Market Outreach</span>
                <h2 id="outreach-heading" className="font-display text-6xl md:text-[9rem] text-white leading-[0.85] font-black uppercase tracking-tighter mb-6">
                  COMMUNITY<br /><span className="text-primary">ENGAGEMENT</span>
                </h2>
                <div className="inline-block bg-primary text-black px-6 py-2 font-display font-black uppercase tracking-widest text-xs">
                  Institutional Channel Strategy
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {channels.map((ch, i) => (
            <RevealSection key={ch.title} direction="up" delay={i * 100}>
              <article className="bg-white/5 border border-white/10 p-10 hover:border-primary transition-all group diagonal-cut h-full">
                <div className="w-16 h-16 bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <ch.icon className="w-8 h-8 text-primary group-hover:text-black" />
                </div>
                <h3 className="font-display text-3xl text-white uppercase font-black tracking-tight mb-4 group-hover:text-primary transition-colors leading-none">{ch.title}</h3>
                <p className="text-white/40 font-body text-base leading-relaxed">{ch.desc}</p>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketOutreachSection;
