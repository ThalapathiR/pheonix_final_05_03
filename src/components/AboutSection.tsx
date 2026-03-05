import { Target, Users, Trophy, Clock } from "lucide-react";
import { RevealSection } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: "Iron Goals",
      description: "Personalized bodybuilding and strength plans tailored to your physique goals.",
    },
    {
      icon: Users,
      title: "Hardcore Community",
      description: "Join a dedicated brotherhood of athletes pushing each other to the absolute limit.",
    },
    {
      icon: Trophy,
      title: "Pure Results",
      description: "Proven high-intensity methods that deliver massive, lasting transformations.",
    },
    {
      icon: Clock,
      title: "24/7 Iron Access",
      description: "The grind never stops. Train anytime with round-the-clock facility access.",
    },
  ];

  return (
    <section
      id="about"
      className="section-padding bg-black texture-grain"
      aria-labelledby="about-heading"
    >
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <RevealSection direction="left" className="space-y-8">
            <div>
              <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                The Phoenix Gym Legacy
              </span>
              <h2
                id="about-heading"
                className="font-display text-5xl md:text-6xl text-white leading-tight font-black uppercase tracking-tighter"
              >
                WHERE <span className="text-primary">PHOENIXES</span> ARE FORGED
              </h2>
            </div>

            <p className="text-lg text-white/70 font-body leading-relaxed max-w-xl">
              Phoenix Gym isn't just a workout spot—it's a high-performance sanctuary for those who demand absolute excellence. We combine raw industrial energy with cutting-edge science.
            </p>

            <p className="text-lg text-white/70 font-body leading-relaxed max-w-xl">
              Our floor features 100% <strong>imported, biomechanically precise gear</strong> from the world's leading manufacturers. No fluff, no excuses—just pure performance.
            </p>

            <div className="flex flex-wrap items-center gap-8 pt-8 border-t border-primary/20">
              <div>
                <p className="font-display text-4xl text-primary font-black tracking-tighter">15+</p>
                <p className="text-xs text-white/50 uppercase tracking-widest font-black">Years of Power</p>
              </div>
              <div className="w-px h-12 bg-primary/20 hidden sm:block"></div>
              <div>
                <p className="font-display text-4xl text-primary font-black tracking-tighter">ELITE</p>
                <p className="text-xs text-white/50 uppercase tracking-widest font-black">Certified Coaches</p>
              </div>
              <div className="w-px h-12 bg-primary/20 hidden sm:block"></div>
              <div>
                <p className="font-display text-4xl text-primary font-black tracking-tighter">100%</p>
                <p className="text-xs text-white/50 uppercase tracking-widest font-black">Imported Iron</p>
              </div>
            </div>
          </RevealSection>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6 relative">
            <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none" />

            {features.map((feature, index) => (
              <RevealSection key={feature.title} direction="up" delay={index * 150} className="h-full">
                <div
                  className="bg-white/5 border border-white/10 p-8 hover:border-primary transition-all duration-300 group diagonal-cut h-full flex flex-col justify-start"
                >
                  <div className="w-16 h-16 bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors shrink-0">
                    <feature.icon className="w-8 h-8 text-primary group-hover:text-black" />
                  </div>
                  <h3 className="font-display text-2xl text-white mb-2 uppercase font-black tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 font-body text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
