import { Thermometer, Shield, UtensilsCrossed, Sparkles, Users, Hammer, ClipboardCheck } from "lucide-react";
import { RevealSection } from "@/hooks/useScrollReveal";

const OperationsSection = () => {
  const sections = [
    {
      icon: Thermometer,
      title: "Environment & Ambience",
      items: [
        "Air conditioning maintained at a consistent 22°C, alternated every hour",
        "Floor, spa, and common areas kept to 5-star cleanliness standards",
        "Bell reminder system every 10 minutes per session",
        "Group cheering every 5 minutes during peak hours to energize the floor",
      ],
    },
    {
      icon: Sparkles,
      title: "Equipment & Hygiene",
      items: [
        "All equipment switched OFF immediately after use for efficiency",
        "Every item returned to its designated place after use",
        "Clean workout attire and hand sanitiser mandatory for all athletes",
        "Zero noise pollution — no dropping or slamming of weights",
      ],
    },
    {
      icon: UtensilsCrossed,
      title: "Nutrition & Fuel",
      items: [
        "Hydration stations with clean drinking water at all times",
        "On-site nutrition bar: supplements, eggs, sprouts, energy bars",
        "Dietitian-approved menu aligned with member health goals",
      ],
    },
    {
      icon: Shield,
      title: "Safety & Security",
      items: [
        "Full CCTV coverage — floor, spa, corridors, entry/exit, and parking",
        "First Aid kit stocked with fever tablets, painkillers, and bandages",
        "Heart Attack Saver Pack (AED / CPR kit) accessible at all times",
        "Toilets and dressing rooms monitored for safety with zero tolerance",
      ],
    },
  ];

  const staff = [
    { role: "Facility Manager", icon: ClipboardCheck, desc: "Day-to-day operations and oversight" },
    { role: "Security Personnel", icon: Shield, desc: "Round-the-clock safety and CCTV monitoring" },
    { role: "Housekeeping", icon: Sparkles, desc: "Continuous 5-star cleanliness standards" },
    { role: "Technician", icon: Hammer, desc: "Preventive maintenance of all gear" },
    { role: "Front Desk", icon: Users, desc: "Member onboarding and feedback management" },
  ];

  return (
    <section id="operations" className="section-padding bg-black texture-grain" aria-labelledby="ops-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
              Operations Standards
            </span>
            <h2 id="ops-heading" className="font-display text-5xl md:text-7xl text-white font-black leading-tight mb-6 uppercase tracking-tighter">
              ELITE <span className="text-primary">EXECUTION</span>
            </h2>
            <p className="text-lg text-white/60 font-body">
              A premium wellness destination must deliver a premium experience at every touchpoint. These standards are non-negotiable.
            </p>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          {sections.map((section, i) => (
            <RevealSection key={section.title} direction="up" delay={i * 100}>
              <div className="bg-white/5 border border-white/10 p-10 diagonal-cut hover:border-primary/50 transition-all group">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                    <section.icon className="w-7 h-7 text-primary group-hover:text-black" />
                  </div>
                  <h3 className="font-display text-3xl text-white uppercase font-black tracking-tight">{section.title}</h3>
                </div>
                <ul className="space-y-4">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-4">
                      <div className="w-2 h-2 bg-primary mt-2 flex-shrink-0" />
                      <p className="text-white/50 font-body text-base leading-relaxed">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealSection>
          ))}
        </div>

        {/* Staff Section */}
        <RevealSection direction="up">
          <div className="border-t border-white/5 pt-20">
            <h3 className="font-display text-4xl text-white text-center uppercase font-black tracking-tighter mb-12">Mission Critical Personnel</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              {staff.map((s, i) => (
                <div key={s.role} className="text-center flex flex-col items-center">
                  <div className="w-16 h-16 bg-white/5 flex items-center justify-center mb-4 diagonal-cut group hover:bg-white/10 transition-colors">
                    <s.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-display text-sm text-white uppercase font-black tracking-widest mb-2">{s.role}</h4>
                  <p className="text-[10px] text-white/40 font-body uppercase tracking-[0.2em]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default OperationsSection;
