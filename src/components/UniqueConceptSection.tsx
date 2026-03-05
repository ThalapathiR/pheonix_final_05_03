import { RevealSection } from "@/hooks/useScrollReveal";
import { Wind, Snowflake, Ghost, Heart, Hand, Zap, Brain, Waves, Activity, Sparkles, Stethoscope, Apple, Thermometer } from "lucide-react";

const UniqueConceptSection = () => {
  const services = [
    { name: "Steam Bath", icon: Wind, desc: "Traditional thermal therapy" },
    { name: "Ice Bath", icon: Snowflake, desc: "Cold immersion recovery" },
    { name: "Massage Chairs", icon: Ghost, desc: "Automated full-body relief" },
    { name: "Couples Therapy", icon: Heart, desc: "Synchronised relaxation" },
    { name: "Full Body Massage", icon: Hand, desc: "Professional therapeutic touch" },
    { name: "Acupressure", icon: Zap, desc: "Pressure point healing" },
    { name: "Acupuncture", icon: Brain, desc: "Certified systemic health" },
    { name: "Varma Healing", icon: Waves, desc: "Ancient energy restoration" },
    { name: "Foot Reflexology", icon: Activity, desc: "Targeted stress relief" },
    { name: "Full Spa", icon: Sparkles, desc: "Luxury hotel-grade treatments" },
    { name: "Nutrition Experts", icon: Apple, desc: "Personalised meal plans" },
    { name: "Physiotherapists", icon: Stethoscope, desc: "Injury prevention & rehab" },
    { name: "Medical Clinic", icon: Thermometer, desc: "On-site health support" },
  ];

  return (
    <section id="unique-concept" className="section-padding bg-black texture-grain" aria-labelledby="concept-heading">
      <div className="container-max mx-auto text-center">
        <RevealSection direction="up">
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
            The Unique Concept
          </span>
          <h2 id="concept-heading" className="font-display text-5xl md:text-7xl text-white font-black leading-tight mb-8 max-w-5xl mx-auto uppercase tracking-tighter">
            CRUISE-LEVEL <span className="text-primary">WELLNESS</span> ON LAND
          </h2>
          <p className="text-white/60 font-body text-lg max-w-3xl mx-auto mb-16">
            Every luxury amenity available on a 5-star cruise ship is now accessible every day, right in your city.
          </p>
        </RevealSection>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {services.map((service, i) => (
            <RevealSection key={service.name} direction="up" delay={i * 50}>
              <div className="bg-white/5 border border-white/10 p-6 flex items-center gap-4 group hover:border-primary transition-all diagonal-cut h-full">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors flex-shrink-0">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-black" />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-display font-black text-white uppercase tracking-wider mb-1">{service.name}</h3>
                  <p className="text-[10px] text-white/40 font-body uppercase tracking-widest">{service.desc}</p>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>

        <RevealSection direction="scale" delay={250}>
          <div className="relative p-12 md:p-20 bg-primary/5 border border-primary/20 diagonal-cut max-w-5xl mx-auto overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 stripe-diagonal opacity-10" />

            <p className="relative z-10 text-2xl md:text-4xl text-white font-display font-black uppercase tracking-tighter leading-none mb-8">
              No single land-based fitness centre in India offers this complete stack.
            </p>
            <div className="inline-block bg-primary text-black px-8 py-3 font-display font-black uppercase tracking-[0.3em] text-sm">
              THIS IS THE COMPETITIVE MOAT
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default UniqueConceptSection;
