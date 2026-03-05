import { GraduationCap, Users, MessageSquare, ShieldCheck, ClipboardCheck, MapPin, Trophy, Heart, Zap, Stethoscope } from "lucide-react";
import { RevealSection } from "@/hooks/useScrollReveal";

const CoachingSection = () => {
  const onboardingSteps = [
    { text: "Initial counselling session with all assigned trainers — goals, health history, limitations", icon: MessageSquare },
    { text: "Personalised health and fitness recommendations tailored to each member", icon: ShieldCheck },
    { text: "Collection of feedback, suggestions, and expectations from the member", icon: ClipboardCheck },
    { text: "Full facility orientation — gym floor, spa, wellness services, nutrition bar", icon: MapPin },
    { text: "First milestone set, tracked, and reviewed at Week 2 check-in", icon: Trophy },
  ];

  const trainingTeam = [
    { text: "Paid, certified professional trainers — both male and female staff", icon: Users },
    { text: "Senior Trainers + Amateur Assistants + Apprentices structure", icon: GraduationCap },
    { text: "Specialist wellness practitioners: physiotherapist, dietitian, clinic therapist", icon: Stethoscope },
  ];

  const tiers = [
    { tier: "Junior", profile: "New to gym culture — under 6 months of consistent training. Full support, guided onboarding." },
    { tier: "Senior", profile: "Established member — 6 months to 2 years. Mentors juniors, eligible for Tank competitions." },
    { tier: "Super Senior", profile: "Veteran — 2+ years. Leadership role, star benefits, priority booking for wellness services." },
  ];

  const values = [
    { level: "Entry (₹499 tier)", desc: "Full counselling, feedback, and trainer attention from Day 1. Worth delivered in full. Pathway to upgrade embedded in the experience." },
    { level: "Premium (₹10,000+)", desc: "Elevated, white-glove experience. Members feel privileged and valued — a wellness journey, not just a gym membership." },
  ];

  return (
    <section id="coaching" className="section-padding bg-black texture-grain" aria-labelledby="coaching-heading">
      <div className="container-max mx-auto">
        <RevealSection direction="up">
          <div className="relative w-full h-[28rem] mb-24 overflow-hidden border-b-8 border-primary group">
            <img
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
              alt="Elite Coaching"
              className="w-full h-full object-cover scale-105 opacity-50 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 flex items-center px-12">
              <div className="max-w-3xl">
                <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-6 block font-black">Coaching & Member Journey</span>
                <h2 id="coaching-heading" className="font-display text-6xl md:text-9xl text-white leading-[0.85] font-black uppercase tracking-tighter mb-6">
                  THE MEMBER <br /><span className="text-primary">PROTOCOL</span>
                </h2>
                <div className="inline-block bg-primary text-black px-6 py-2 font-display font-black uppercase tracking-widest text-xs">
                  Precision Onboarding System
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Training Team & Onboarding */}
        <div className="grid lg:grid-cols-2 gap-20 mb-32">
          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-4xl text-white uppercase font-black tracking-tight tracking-tighter">Elite Coaching Core</h3>
            </div>
            <div className="space-y-6">
              {trainingTeam.map((t, i) => (
                <RevealSection key={t.text} direction="left" delay={i * 100}>
                  <div className="bg-white/5 border-l-4 border-white/10 p-6 hover:border-primary transition-all group diagonal-cut">
                    <div className="flex items-center gap-4">
                      <t.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                      <p className="text-white/60 font-body text-base">{t.text}</p>
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-12">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                <ClipboardCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display text-4xl text-white uppercase font-black tracking-tighter">The Phoenix Protocol</h3>
            </div>
            <div className="space-y-4">
              {onboardingSteps.map((step, i) => (
                <RevealSection key={step.text} direction="right" delay={i * 80}>
                  <div className="flex items-start gap-4 p-4 border border-white/5 hover:bg-white/5 transition-all">
                    <span className="font-display text-primary font-black text-xl">0{i + 1}</span>
                    <p className="text-white/50 font-body text-sm leading-relaxed">{step.text}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>

        {/* Member Tiers */}
        <div className="mb-32">
          <h3 className="font-display text-4xl text-white text-center uppercase font-black tracking-tighter mb-16 underline decoration-primary decoration-4 underline-offset-8">Member Tiers (By Experience)</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {tiers.map((t, i) => (
              <RevealSection key={t.tier} direction="up" delay={i * 150}>
                <div className="bg-white/5 border border-white/10 p-10 diagonal-cut hover:border-primary transition-all group relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 text-8xl font-display font-black text-white/5 uppercase tracking-tighter group-hover:text-primary/10 transition-colors">{t.tier[0]}</div>
                  <h4 className="font-display text-3xl text-white uppercase font-black tracking-tight mb-6 group-hover:text-primary transition-colors">{t.tier}</h4>
                  <p className="text-white/50 font-body text-base leading-relaxed relative z-10">{t.profile}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>

        {/* Value Philosophy */}
        <div className="border border-white/10 p-12 bg-primary/5 diagonal-cut">
          <h3 className="font-display text-4xl text-white uppercase font-black tracking-tighter mb-12">Membership Value Philosophy</h3>
          <div className="grid md:grid-cols-2 gap-12">
            {values.map((v, i) => (
              <div key={v.level} className="space-y-4">
                <h4 className="font-display text-2xl text-primary uppercase font-black tracking-tight underline decoration-primary/30 decoration-2 underline-offset-4">{v.level}</h4>
                <p className="text-white/70 font-body text-lg leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoachingSection;
