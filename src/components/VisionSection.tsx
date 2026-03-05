import { Eye, Target, Heart } from "lucide-react";
import sectionImg from "@/assets/section-vision.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const VisionSection = () => {
  return (
    <section id="vision" className="section-padding bg-black texture-grain" aria-labelledby="vision-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="relative w-full h-80 md:h-[24rem] mb-24 overflow-hidden border-b-4 border-primary group">
            <img src={sectionImg} alt="Gym Vision" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-2xl">
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">Vision, Mission & Culture</span>
                <h2 id="vision-heading" className="font-display text-6xl md:text-9xl text-white leading-none uppercase tracking-tighter mb-4 font-black">
                  OUR <span className="text-primary">PURPOSE</span>
                </h2>
              </div>
            </div>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <RevealSection direction="left" delay={100}>
            <div className="bg-white/5 border border-white/10 p-12 hover:border-primary transition-all group diagonal-cut h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Eye className="w-7 h-7 text-primary group-hover:text-black" />
                </div>
                <h3 className="font-display text-4xl text-white uppercase font-black tracking-tight">Vision</h3>
              </div>
              <p className="text-white/60 font-body text-lg leading-relaxed">
                To be India's most trusted and transformative Fitness & Wellness destination — a place where every member, regardless of budget, experiences the full luxury of a cruise ship wellness journey, every single day.
              </p>
            </div>
          </RevealSection>

          <RevealSection direction="right" delay={200}>
            <div className="bg-white/5 border border-white/10 p-12 hover:border-primary transition-all group diagonal-cut h-full">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Target className="w-7 h-7 text-primary group-hover:text-black" />
                </div>
                <h3 className="font-display text-4xl text-white uppercase font-black tracking-tight">Mission</h3>
              </div>
              <p className="text-white/60 font-body text-lg leading-relaxed">
                To make holistic health accessible — combining elite fitness training with world-class wellness therapies, clinical expertise, and a culture of community, discipline, and transformation.
              </p>
            </div>
          </RevealSection>
        </div>

        {/* Daily Pledge */}
        <RevealSection direction="scale" delay={300}>
          <div className="max-w-4xl mx-auto relative">
            <div className="bg-primary/10 border-2 border-primary p-16 diagonal-cut text-center overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/30" />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-primary/30" />

              <div className="flex flex-col items-center justify-center gap-6 mb-8">
                <Heart className="w-10 h-10 text-primary animate-pulse" />
                <h3 className="font-display text-3xl text-white uppercase font-black tracking-widest">The Daily Pledge</h3>
              </div>

              <div className="relative">
                <span className="absolute -top-10 -left-6 text-8xl font-display text-primary/10 font-black">"</span>
                <p className="text-white font-display text-2xl md:text-4xl font-black uppercase tracking-tight leading-tight italic px-8">
                  I commit to my health, my goals, and my community. I train with discipline, I recover with gratitude, and I rise — every single day.
                </p>
                <span className="absolute -bottom-10 -right-6 text-8xl font-display text-primary/10 font-black">"</span>
              </div>

              <p className="text-xs text-primary/50 font-display uppercase tracking-[0.4em] mt-12 font-black">
                Read aloud by all members at the start of each day
              </p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};

export default VisionSection;
