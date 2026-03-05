import { Dumbbell, Activity, Shield, Heart, Zap, Flame, Trophy, Timer, Crosshair, Users, Target, Stethoscope, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import sectionImg from "@/assets/section-fitness.jpg";
import ptImg from "@/assets/workouts/personal-training.png";
import weightImg from "@/assets/workouts/weight-training.png";
import crossfitImg from "@/assets/workouts/crossfit.png";
import yogaImg from "@/assets/workouts/yoga-mobility.png";
import zumbaImg from "@/assets/workouts/zumba.png";
import boxingImg from "@/assets/workouts/boxing-mma.png";
import transformationImg from "@/assets/workouts/body-transformation.png";
import hiitImg from "@/assets/workouts/hiit.png";
import functionalImg from "@/assets/workouts/functional-training.png";
import strengthImg from "@/assets/workouts/strength-conditioning.png";
import groupImg from "@/assets/workouts/group-fitness.png";
import fatLossImg from "@/assets/workouts/fat-loss.png";
import recoveryImg from "@/assets/workouts/recovery-stretching.png";

const FitnessServicesSection = () => {
  const programs = [
    {
      id: "personal-training",
      icon: Trophy,
      title: "Personal Training",
      image: ptImg,
      desc: "One-on-one coaching tailored to your body, fitness level, and goals. Our certified trainers design personalized workout plans focusing on technique, performance, and measurable precision.",
      benefits: ["Customized workout plans", "Faster fitness progress", "Proper exercise technique"],
    },
    {
      id: "weight-training",
      icon: Dumbbell,
      title: "Weight Training",
      image: weightImg,
      desc: "Build strength, improve muscle tone, and enhance performance with our premium free weights and advanced resistance machines designed for serious strength development.",
      benefits: ["Increased muscle mass", "Improved metabolism", "Better bone density"],
    },
    {
      id: "crossfit-training",
      icon: Zap,
      title: "CrossFit Training",
      image: crossfitImg,
      desc: "A high-intensity functional training program combining strength, cardio, agility, and endurance. Challenge your limits alongside a motivating community of fitness enthusiasts.",
      benefits: ["Improved functional strength", "Burn calories effectively", "Increase stamina"],
    },
    {
      id: "yoga-mobility",
      icon: Heart,
      title: "Yoga & Mobility",
      image: yogaImg,
      desc: "Restore balance between strength, flexibility, and mental well-being in our calm, temperature-controlled studio. Let expert instructors guide you through flows that improve posture and recovery.",
      benefits: ["Increased flexibility", "Reduced stress", "Better posture"],
    },
    {
      id: "zumba-fitness",
      icon: Activity,
      title: "Zumba Fitness",
      image: zumbaImg,
      desc: "A high-energy, dance-based fitness program combining cardio exercise with rhythmic movements. Enjoy a party-like atmosphere while burning fat and boosting cardiovascular health.",
      benefits: ["Cardiovascular health", "Burn calories", "Increase coordination"],
    },
    {
      id: "boxing-mma",
      icon: Shield,
      title: "Boxing & MMA Training",
      image: boxingImg,
      desc: "Build strength, speed, and discipline with professional boxing equipment and combat sports tools. Elite coaching to develop high-performance self-defense and agility skills.",
      benefits: ["Improved strength", "Increased agility", "Self-defense skills"],
    },
    {
      id: "body-transformation",
      icon: Flame,
      title: "Body Transformation",
      image: transformationImg,
      desc: "A comprehensive program combining training, nutrition guidance, and tracking to reinvent your physique. Designed for members looking for visible and sustainable long-term results.",
      benefits: ["Personalized guidance", "Nutrition coaching", "Progress tracking"],
    },
    {
      id: "hiit",
      icon: Timer,
      title: "HIIT",
      image: hiitImg,
      desc: "High-Intensity Interval Training designed to deliver maximum results in minimal time. Short bursts of intense exercise followed by recovery to efficiently burn fat and boost metabolism.",
      benefits: ["Accelerated fat loss", "Increased metabolism", "Efficient workouts"],
    },
    {
      id: "functional-training",
      icon: Crosshair,
      title: "Functional Training",
      image: functionalImg,
      desc: "Focus on exercises that improve real-life movement patterns. Build a stronger, more resilient body by improving balance, coordination, stability, and everyday strength.",
      benefits: ["Core strengthening", "Stability & balance", "Mobility drills"],
    },
    {
      id: "strength-conditioning",
      icon: Target,
      title: "Strength & Conditioning",
      image: strengthImg,
      desc: "Designed to improve power, speed, agility, and endurance. An elite program tailored for athletes and individuals aiming to elevate their overall physical capabilities.",
      benefits: ["Speed & agility drills", "Power training", "Core stability"],
    },
    {
      id: "group-fitness",
      icon: Users,
      title: "Group Fitness Classes",
      image: groupImg,
      desc: "Stay motivated in a dynamic group environment suitable for all fitness levels. Experience structured workouts led by professionals for safe, consistent, and engaging training.",
      benefits: ["Structured workouts", "Social motivation", "Safe guided routines"],
    },
    {
      id: "fat-loss",
      icon: Activity,
      title: "Fat Loss Programs",
      image: fatLossImg,
      desc: "Targeted workouts combined with specialized nutritional guidance to help you lose body fat sustainably. Achieve a leaner body through structured progression and healthy habits.",
      benefits: ["Fat-burning workouts", "Nutrition management", "Lifestyle changes"],
    },
    {
      id: "recovery-stretching",
      icon: Stethoscope,
      title: "Recovery & Stretching",
      image: recoveryImg,
      desc: "Essential for maintaining peak performance. Focus on deep stretching, mobility work, and muscle relaxation to accelerate recovery and reduce the risk of structural injuries.",
      benefits: ["Reduced soreness", "Improved flexibility", "Faster recovery"],
    },
  ];

  return (
    <section id="services" className="bg-black relative overflow-hidden texture-grain pb-32" aria-labelledby="services-heading">
      {/* Decorative Glow */}
      <div className="absolute top-[10%] right-[-10%] w-[40%] h-[40%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[-10%] w-[30%] h-[30%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="pt-32 pb-16 px-6 lg:px-12 max-w-7xl mx-auto text-center relative z-10 animate-fade-in-up">
        <span className="text-primary font-display tracking-[0.3em] uppercase text-sm font-black mb-4 block">
          World-Class Standards
        </span>
        <h2 id="services-heading" className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8 leading-none">
          Fitness <span className="text-primary">Services</span>
        </h2>
        <p className="text-zinc-400 font-body text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
          At our gym, we provide a comprehensive range of professional fitness services designed to help you achieve your health and fitness goals. Whether you are looking to build muscle, lose weight, improve endurance, or simply maintain a healthy lifestyle, our expert trainers and structured programs ensure you receive the best possible training experience.
        </p>
      </div>

      <div className="container-max mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <article
              key={program.title}
              className="group relative bg-zinc-900/40 rounded-3xl overflow-hidden border border-white/5 hover:border-primary/40 transition-all duration-500 animate-fade-in-up flex flex-col h-full"
              style={{ animationDelay: `${(i % 3) * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-[1.5s] ease-out opacity-80 group-hover:opacity-100 mix-blend-luminosity group-hover:mix-blend-normal"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-90 group-hover:opacity-60 transition-opacity duration-500" />

                {/* Icon Overlay */}
                <div className="absolute bottom-5 left-6 w-14 h-14 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500 shadow-xl">
                  <program.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-transparent to-zinc-950/80">
                <h3 className="font-display text-2xl lg:text-3xl font-black uppercase tracking-tight text-white mb-4 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                <p className="text-zinc-400 font-body text-base leading-relaxed mb-8 flex-grow">
                  {program.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {program.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm font-body text-zinc-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/70 mr-3 shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <Link to={`/programs/${program.id}`} className="flex items-center text-xs uppercase tracking-[0.2em] font-bold text-white group-hover:text-primary transition-colors mt-auto w-fit">
                  <span className="mr-3">Explore Program</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-2 transition-transform duration-300" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Global CTA */}
        <div className="mt-32 pt-16 border-t border-white/5 flex flex-col items-center text-center animate-fade-in-up">
          <h3 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tight mb-6">
            Start Your Fitness <span className="text-primary block md:inline mt-2 md:mt-0">Journey Today</span>
          </h3>
          <p className="text-zinc-400 font-body text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            No matter your fitness level or goal, our professional trainers and structured programs are here to guide you every step of the way. Train with purpose. Transform your body. Elevate your lifestyle.
          </p>
          <a href="/contact" className="inline-flex items-center justify-center h-16 px-12 rounded-full bg-primary text-primary-foreground font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:shadow-[0_0_50px_rgba(34,197,94,0.5)] uppercase tracking-[0.2em] font-body hover:bg-white hover:text-black">
            Join Our Community
          </a>
        </div>
      </div>
    </section>
  );
};

export default FitnessServicesSection;
