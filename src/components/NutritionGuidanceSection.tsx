import { CheckCircle2, Apple, Target, Activity, Heart, Shield, Dumbbell } from "lucide-react";
import nutritionImage from "@/assets/nutrition-guidance.png";

const NutritionGuidanceSection = () => {
    const steps = [
        "Understand your body's nutritional needs",
        "Create a personalized meal strategy",
        "Improve eating habits and lifestyle choices",
        "Monitor progress and adjust your plan",
        "Stay accountable and motivated",
    ];

    const planBasis = [
        "Body weight and body composition",
        "Fitness goals and training program",
        "Daily activity level and lifestyle",
        "Food preferences and dietary habits",
        "Calorie and macronutrient requirements",
    ];

    const programs = [
        {
            title: "Fat Loss Programs",
            desc: "Structured calorie-controlled meal plans that help reduce body fat while maintaining muscle mass.",
            icon: Activity,
        },
        {
            title: "Muscle Building Plans",
            desc: "High-protein nutrition strategies designed to support muscle growth and recovery.",
            icon: Dumbbell,
        },
        {
            title: "Performance Nutrition",
            desc: "Fuel your body properly to improve endurance, strength, and workout performance.",
            icon: Target,
        },
        {
            title: "Lifestyle & Wellness Nutrition",
            desc: "Balanced nutrition plans that support overall health, energy levels, and long-term well-being.",
            icon: Heart,
        },
    ];

    const ongoingSupport = [
        "Regular nutrition check-ins",
        "Diet plan adjustments based on results",
        "Practical food guidance and tips",
        "Continuous motivation and support",
    ];

    return (
        <section className="bg-black text-white py-24 border-t border-white/10 overflow-hidden">
            <div className="container-max mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center mb-24 animate-fade-in-up">
                    <div className="lg:w-1/2 space-y-8 z-10 relative">
                        <div>
                            <span className="text-primary font-display tracking-[0.3em] uppercase text-sm font-black mb-4 block">
                                Fuel Your Success
                            </span>
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-black uppercase tracking-tight mb-6 leading-tight">
                                Professional <span className="text-primary">Nutrition Guidance</span>
                            </h2>
                            <p className="text-white/70 font-body text-lg leading-relaxed mb-6">
                                At our gym, we understand that fitness is not just about training — it's about nutrition, lifestyle, and consistency. That's why we offer professional nutrition coaching to help you fuel your body the right way and achieve long-term results.
                            </p>
                            <p className="text-white/70 font-body text-lg leading-relaxed mb-6">
                                Our experienced nutrition coaches work with you to design a personalized nutrition plan that supports your fitness goals, improves your health, and fits your daily routine.
                            </p>
                            <p className="text-white/70 font-body text-lg leading-relaxed">
                                Whether your goal is fat loss, muscle gain, improved energy, or overall wellness, proper nutrition is the foundation of your success.
                            </p>
                        </div>
                    </div>
                    <div className="lg:w-1/2 relative w-full">
                        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full"></div>
                        <img
                            src={nutritionImage}
                            alt="Healthy balanced meal representing nutrition guidance"
                            className="relative z-10 w-full aspect-video md:aspect-[4/3] object-cover rounded-sm border border-white/10 shadow-2xl transition-transform duration-700 hover:scale-[1.02]"
                        />
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-16 mb-24">
                    <div className="bg-white/5 border border-white/10 p-8 md:p-12 hover:border-primary/50 transition-colors duration-500 group animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                        <div className="w-14 h-14 bg-primary/20 flex items-center justify-center mb-6">
                            <Shield className="w-7 h-7 text-primary" />
                        </div>
                        <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-4">Dedicated Nutrition Coach</h3>
                        <p className="text-white/70 font-body mb-6 leading-relaxed">
                            When you join our nutrition program, you will receive guidance from a dedicated nutrition coach who will support you throughout your transformation journey. Your coach will help you:
                        </p>
                        <ul className="space-y-4 mb-8">
                            {steps.map((step, idx) => (
                                <li key={idx} className="flex items-start text-white/80 font-body">
                                    <CheckCircle2 className="w-5 h-5 text-primary mr-4 mt-0.5 shrink-0" />
                                    <span>{step}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="border-t border-white/10 pt-6 text-white/90 font-medium italic">
                            "With expert support, you don't have to guess what to eat — you'll follow a structured plan designed for your results."
                        </p>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-8 md:p-12 hover:border-primary/50 transition-colors duration-500 group animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        <div className="w-14 h-14 bg-primary/20 flex items-center justify-center mb-6">
                            <Apple className="w-7 h-7 text-primary" />
                        </div>
                        <h3 className="text-2xl font-display font-black uppercase tracking-tight mb-4">Personalized Nutrition Plans</h3>
                        <p className="text-white/70 font-body mb-6 leading-relaxed">
                            No two bodies are the same, which is why we focus on customized nutrition planning. Your nutrition plan will be designed based on:
                        </p>
                        <ul className="space-y-4 mb-8">
                            {planBasis.map((item, idx) => (
                                <li key={idx} className="flex items-start text-white/80 font-body">
                                    <CheckCircle2 className="w-5 h-5 text-primary mr-4 mt-0.5 shrink-0" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="border-t border-white/10 pt-6 text-white/90 font-medium italic">
                            "This approach ensures that your nutrition plan is effective, sustainable, and easy to follow."
                        </p>
                    </div>
                </div>

                <div className="mb-24 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tight mb-6">
                            Nutrition Programs <span className="text-primary">For Every Goal</span>
                        </h2>
                        <p className="text-white/70 font-body text-lg">
                            Our nutrition coaching supports a wide range of health and fitness goals.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programs.map((prog, idx) => (
                            <div key={idx} className="bg-white/5 p-8 border border-white/10 hover:border-primary transition-all duration-500 group">
                                <prog.icon className="w-10 h-10 text-white/30 group-hover:text-primary transition-colors mb-6 group-hover:scale-110 transform duration-300" />
                                <h4 className="text-xl font-display font-black uppercase mb-4 tracking-tight">{prog.title}</h4>
                                <p className="text-white/60 font-body leading-relaxed">{prog.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 md:p-12 lg:p-16 flex flex-col lg:flex-row items-center gap-12 animate-fade-in-up cursor-default" style={{ animationDelay: '400ms' }}>
                    <div className="lg:w-1/2">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-black uppercase tracking-tight mb-6 leading-tight">
                            Ongoing Support & <span className="text-primary block mt-2">Progress Tracking</span>
                        </h2>
                        <p className="text-white/70 font-body mb-8 text-lg leading-relaxed">
                            Nutrition is a continuous process, and your body evolves over time. Our coaches regularly track your progress and update your plan to ensure you stay on the right path.
                        </p>
                        <ul className="space-y-4">
                            {ongoingSupport.map((item, idx) => (
                                <li key={idx} className="flex items-center text-white/90 font-body font-medium">
                                    <div className="w-2 h-2 bg-primary rounded-full mr-4"></div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="text-white/50 mt-8 text-sm uppercase tracking-widest font-black">
                            Ensuring you stay consistent and continue progressing toward your goals.
                        </p>
                    </div>

                    <div className="lg:w-1/2 bg-black border border-white/10 p-8 md:p-12 text-center w-full relative overflow-hidden group flex flex-col justify-between">
                        <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors duration-500"></div>
                        <div className="relative z-10">
                            <h3 className="text-2xl md:text-3xl font-display font-black uppercase tracking-tight mb-6">Start Your Transformation Today</h3>
                            <p className="text-white/60 font-body mb-8 leading-relaxed">
                                Combining expert training with professional nutrition guidance creates the most effective path to lasting results. Join our nutrition coaching program and take control of your health with a plan designed specifically for you.
                            </p>
                            <div className="text-primary font-display font-black text-2xl md:text-3xl uppercase tracking-[0.2em] leading-relaxed mb-10">
                                Train smarter.<br />Eat better.<br />Achieve more.
                            </div>

                            <a href="/contact" className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-primary text-black font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(213,255,0,0.2)] hover:shadow-[0_0_50px_rgba(213,255,0,0.4)] uppercase tracking-[0.1em] font-body hover:bg-white w-full sm:w-auto">
                                Get Your Dedicated Diet Plan
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default NutritionGuidanceSection;
