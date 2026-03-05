import sectionImg from "@/assets/section-revenue.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const RevenueSection = () => {
  const streams = [
    { num: 1, name: "Daily / Hourly Access", desc: "Walk-in pricing for non-members, guests, and trial visitors." },
    { num: 2, name: "Weekly Membership", desc: "Short-commitment plan — ideal for trial converts." },
    { num: 3, name: "Monthly Membership", desc: "Core recurring revenue — standard rolling access." },
    { num: 4, name: "Quarterly / Half-Yearly Plan", desc: "Discounted longer-term plans driving commitment." },
    { num: 5, name: "Annual Membership", desc: "Best-value plan — highest LTV and loyalty benefits." },
    { num: 6, name: "Wellness Service Packages", desc: "Steam, ice bath, spa, massage, acupuncture add-ons." },
    { num: 7, name: "Specialist Consultations", desc: "Nutrition, physiotherapy, and mental health therapy." },
    { num: 8, name: "Nutrition Bar & Retail", desc: "Supplements, energy bars, health products retail." },
    { num: 9, name: "Corporate Wellness Contracts", desc: "B2B bulk packages sold to institutions and factories." },
    { num: 10, name: "Events & Competitions", desc: "Member events, Tank tournaments, workshops." },
  ];

  return (
    <section id="revenue" className="section-padding bg-black texture-grain" aria-labelledby="revenue-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="relative w-full h-[28rem] mb-24 overflow-hidden border-l-8 border-primary group">
            <img src={sectionImg} alt="Revenue Streams" className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-2xl">
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">Revenue Model</span>
                <h2 id="revenue-heading" className="font-display text-6xl md:text-9xl text-white leading-[0.85] font-black uppercase tracking-tighter mb-6">
                  DIVERSIFIED<br /><span className="text-primary text-stroke">ENGINE</span>
                </h2>
                <div className="inline-block bg-primary text-black px-6 py-2 font-display font-black uppercase tracking-widest text-xs">
                  10+ Revenue Channels
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-px bg-white/10 border border-white/10">
          {streams.map((s, i) => (
            <RevealSection key={s.num} direction="up" delay={i * 50}>
              <div className="bg-black p-8 hover:bg-primary group transition-all duration-500 h-full flex flex-col justify-between">
                <div>
                  <span className="font-display text-5xl text-white/10 group-hover:text-black/20 transition-colors leading-none font-black block mb-6">{String(s.num).padStart(2, '0')}</span>
                  <h3 className="font-display text-lg text-white uppercase font-black tracking-tight mb-4 group-hover:text-black transition-colors">{s.name}</h3>
                </div>
                <p className="text-white/40 font-body text-xs leading-relaxed group-hover:text-black/70 transition-colors uppercase tracking-widest">{s.desc}</p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RevenueSection;
