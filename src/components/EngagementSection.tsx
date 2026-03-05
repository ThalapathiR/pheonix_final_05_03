import { Star, Trophy, Zap } from "lucide-react";
import sectionImg from "@/assets/section-engagement.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const EngagementSection = () => {
  const ratings = [
    { type: "Facility Rating", purpose: "Members rate cleanliness, equipment, and environment — drives accountability and standards" },
    { type: "Coach Rating", purpose: "Transparent trainer performance feedback — incentivises trainer excellence" },
    { type: "Member Rating", purpose: "Peer and trainer recognition of member dedication — builds community" },
  ];

  const rewards = [
    "Weekly Top 5 and Monthly Top 5 performer recognition with tangible rewards",
    "Star accumulation system — more stars unlock discounts, perks, and exclusive privileges",
    "Weekly Tank Competitions — themed physical challenges that drive retention, excitement, and social sharing",
    "Surprise Tank rounds — unpredictable, viral-worthy in-gym events",
  ];

  return (
    <section id="engagement" className="section-padding bg-black texture-grain" aria-labelledby="engage-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="relative w-full h-80 md:h-[28rem] mb-24 overflow-hidden border-r-8 border-primary group">
            <img src={sectionImg} alt="Member Engagement" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-l from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-end px-12 text-right">
              <div className="max-w-2xl">
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">Retention Engine</span>
                <h2 id="engage-heading" className="font-display text-6xl md:text-9xl text-white leading-[0.85] font-black uppercase tracking-tighter mb-6">
                  MEMBER <br /><span className="text-primary">ENGAGEMENT</span>
                </h2>
                <div className="inline-block bg-primary text-black px-6 py-2 font-display font-black uppercase tracking-widest text-xs">
                  Active Community Ecosystem
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        <div className="grid lg:grid-cols-2 gap-20">
          {/* Rating System */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                <Star className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-4xl text-white uppercase font-black tracking-tighter">Rating System</h3>
            </div>
            <div className="space-y-6">
              {ratings.map((r, i) => (
                <RevealSection key={r.type} direction="left" delay={i * 100}>
                  <div className="bg-white/5 border border-white/10 p-8 diagonal-cut hover:border-primary transition-all group">
                    <h4 className="font-display text-2xl text-white mb-3 uppercase font-black tracking-tight group-hover:text-primary transition-colors">{r.type}</h4>
                    <p className="text-white/50 font-body text-base leading-relaxed">{r.purpose}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>

          {/* Star Rewards */}
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-4xl text-white uppercase font-black tracking-tighter">Star Rewards</h3>
            </div>
            <div className="space-y-4">
              {rewards.map((r, i) => (
                <RevealSection key={r} direction="right" delay={i * 100}>
                  <div className="flex items-start gap-4 p-6 bg-white/5 border border-white/10 hover:border-primary transition-all">
                    <Zap className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <p className="text-white/60 font-body text-lg leading-relaxed">{r}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngagementSection;
