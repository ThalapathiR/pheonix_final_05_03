import { Instagram, Linkedin, Target, Award, CheckCircle2, HeartHandshake, ShieldCheck } from "lucide-react";
import EditableImage from "./EditableImage";

import headStrengthImg from "@/assets/trainers/head-strength.png";
import ptImg from "@/assets/trainers/personal-trainer.png";
import functionalImg from "@/assets/trainers/functional-fitness.png";
import yogaImg from "@/assets/trainers/yoga-instructor.png";
import crossfitImg from "@/assets/trainers/crossfit-coach.png";

const TrainersSection = () => {
  const trainers = [
    {
      name: "Marcus Steel",
      role: "Head Strength Coach",
      image: headStrengthImg,
      bio: "Specializes in advanced strength training, muscle development, and athletic performance programs.",
      specialty: "Strength & Power",
      instagram: "#",
      linkedin: "#",
      certs: "ISSA, NASM",
      exp: "15+ Years"
    },
    {
      name: "Sarah Jenkins",
      role: "Certified Personal Trainer",
      image: ptImg,
      bio: "Focuses on personalized workout plans designed for fat loss, strength improvement, and overall fitness.",
      specialty: "Transformation",
      instagram: "#",
      linkedin: "#",
      certs: "ACE, CSCS",
      exp: "8+ Years"
    },
    {
      name: "Jake Torres",
      role: "CrossFit Coach",
      image: crossfitImg,
      bio: "Leads high-intensity functional training sessions that build endurance, power, and resilience.",
      specialty: "CrossFit & HIIT",
      instagram: "#",
      linkedin: "#",
      certs: "CF-L3",
      exp: "10+ Years"
    },
    {
      name: "Elena Rostova",
      role: "Functional Fitness Specialist",
      image: functionalImg,
      bio: "Expert in mobility, functional training, and injury prevention techniques.",
      specialty: "Mobility & Rehab",
      instagram: "#",
      linkedin: "#",
      certs: "FMS, Precision Nutrition",
      exp: "12+ Years"
    },
    {
      name: "Maya Lin",
      role: "Yoga & Mobility Instructor",
      image: yogaImg,
      bio: "Guides members through yoga sessions that improve flexibility, posture, and mental relaxation.",
      specialty: "Yoga & Flow",
      instagram: "#",
      linkedin: "#",
      certs: "RYT 500",
      exp: "9+ Years"
    },
  ];

  const valueProps = [
    {
      icon: Target,
      title: "Professional Guidance",
      desc: "Specialized in weight loss, muscle building, athletic performance, and functional fitness."
    },
    {
      icon: Award,
      title: "Certified Professionals",
      desc: "Carefully selected team with certifications in personal training, strength conditioning, and sports nutrition."
    },
    {
      icon: CheckCircle2,
      title: "Personalized Coaching",
      desc: "Customized training strategies helping members progress at their own pace safely."
    },
    {
      icon: HeartHandshake,
      title: "Dedicated Mentorship",
      desc: "More than just instructors — our trainers are mentors who support your entire fitness journey."
    }
  ];

  return (
    <section id="trainers" className="bg-black relative overflow-hidden texture-grain pb-32" aria-labelledby="trainers-heading">
      {/* Decorative Blur */}
      <div className="absolute top-[30%] left-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[60%] right-[-10%] w-[30%] h-[30%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header Section */}
      <div className="pt-32 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center relative z-10 flex flex-col items-center animate-fade-in-up">
        <span className="text-primary font-display tracking-[0.3em] uppercase text-sm font-black mb-4 block">
          Meet Our Expert Fitness Coaches
        </span>
        <h2 id="trainers-heading" className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8 leading-none">
          Our <span className="text-primary">Trainers</span>
        </h2>
        <p className="text-zinc-400 font-body text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
          At Phoenix Gym, our trainers are the heart of everything we do. Our team consists of certified fitness professionals, strength coaches, and wellness specialists who are dedicated to helping every member achieve their personal fitness goals.
        </p>
      </div>

      <div className="container-max mx-auto px-4 z-10 relative">
        {/* Value Props Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {valueProps.map((prop, idx) => (
            <div
              key={idx}
              className="bg-zinc-900/40 border border-white/5 p-8 rounded-3xl hover:border-primary/40 transition-all duration-500 animate-fade-in-up group"
              style={{ animationDelay: `${idx * 150}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-black/50 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-500">
                <prop.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-black text-white mb-4 tracking-wide">{prop.title}</h3>
              <p className="text-zinc-400 font-body text-sm leading-relaxed">{prop.desc}</p>
            </div>
          ))}
        </div>

        {/* Trainers Grid */}
        <div className="mb-24">
          <div className="text-center mb-16 animate-fade-in-up">
            <h3 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white mb-4">
              Our Training <span className="text-primary">Team</span>
            </h3>
            <p className="text-zinc-400 font-body">Each trainer brings a unique combination of experience, knowledge, and passion.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {trainers.map((trainer, index) => (
              <article
                key={trainer.name}
                className="group relative overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/5 hover:border-primary/50 transition-all duration-500 animate-fade-in-up flex flex-col h-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden w-full">
                  <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />

                  {/* Specialty Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/60 backdrop-blur-md border border-white/10 text-white px-3 py-1.5 rounded-full text-[10px] font-body font-bold uppercase tracking-widest group-hover:bg-primary/20 group-hover:border-primary/50 group-hover:text-primary transition-all duration-300">
                      {trainer.specialty}
                    </span>
                  </div>

                  {/* Social Links */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <a href={trainer.instagram} className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-white" aria-label="Instagram">
                      <Instagram size={14} />
                    </a>
                    <a href={trainer.linkedin} className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors text-white" aria-label="LinkedIn">
                      <Linkedin size={14} />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 pt-0 flex flex-col flex-grow relative bg-zinc-900 z-10 -mt-6">
                  <h3 className="font-display text-2xl text-white mb-1 tracking-wide group-hover:text-primary transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-zinc-400 font-body text-xs font-bold uppercase tracking-widest mb-4">
                    {trainer.role}
                  </p>

                  <p className="text-zinc-500 font-body text-sm leading-relaxed mb-6 flex-grow">
                    {trainer.bio}
                  </p>

                  <div className="flex items-center justify-between text-xs font-body tracking-wider text-white bg-black/50 p-3 rounded-xl border border-white/5 mt-auto">
                    <span className="flex flex-col gap-1">
                      <span className="text-zinc-500 text-[9px] uppercase font-bold">Certs</span>
                      {trainer.certs}
                    </span>
                    <span className="w-px h-6 bg-white/10" />
                    <span className="flex flex-col gap-1 text-right">
                      <span className="text-zinc-500 text-[9px] uppercase font-bold">Exp</span>
                      {trainer.exp}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dedicated to Your Transformation */}
        <div className="mb-24 flex flex-col md:flex-row items-center gap-12 bg-white/5 border border-white/10 p-8 md:p-12 lg:p-16 rounded-[2rem] animate-fade-in-up">
          <div className="md:w-1/2">
            <h3 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white mb-6">
              Dedicated to Your <span className="text-primary block mt-2">Transformation</span>
            </h3>
            <p className="text-zinc-400 font-body text-lg mb-6 leading-relaxed">
              Our trainers are not just instructors — they are mentors who support you throughout your fitness journey. They help you stay disciplined, motivated, and focused on achieving your best possible results.
            </p>
            <p className="text-zinc-400 font-body text-lg leading-relaxed">
              Through expert guidance and continuous support, our trainers help transform not only your body but also your confidence, energy, and overall lifestyle.
            </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-4">
            <div className="bg-black/50 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <Target className="w-8 h-8 text-primary mb-4" />
              <span className="font-display font-black text-white tracking-widest uppercase">Stay Focused</span>
            </div>
            <div className="bg-black/50 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <HeartHandshake className="w-8 h-8 text-primary mb-4" />
              <span className="font-display font-black text-white tracking-widest uppercase">Expert Mentor</span>
            </div>
            <div className="bg-black/50 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <ShieldCheck className="w-8 h-8 text-primary mb-4" />
              <span className="font-display font-black text-white tracking-widest uppercase">Discipline</span>
            </div>
            <div className="bg-black/50 border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="w-8 h-8 text-primary mb-4" />
              <span className="font-display font-black text-white tracking-widest uppercase">Confidence</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-zinc-900/50 border border-white/10 rounded-3xl p-10 md:p-16 text-center animate-fade-in-up max-w-4xl mx-auto flex flex-col items-center">
          <ShieldCheck className="w-12 h-12 text-primary mb-6" />
          <h3 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tight text-white mb-6">
            Train With the <span className="text-primary">Best</span>
          </h3>
          <p className="text-zinc-400 font-body text-lg mb-8 leading-relaxed max-w-2xl">
            At Phoenix Gym, our trainers are committed to helping you unlock your full potential. With expert coaching, structured programs, and continuous support, you will have everything you need to achieve your fitness goals.
          </p>
          <p className="text-primary font-display font-black text-xl md:text-2xl uppercase tracking-[0.2em] mb-10">
            Train smarter. Train stronger. Train with Phoenix.
          </p>
          <a href="/contact" className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-primary text-primary-foreground font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] uppercase tracking-[0.2em] font-body text-black hover:bg-white">
            Book a Session
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;
