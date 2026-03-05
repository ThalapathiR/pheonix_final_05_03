import { Sparkles, Dumbbell, Coffee, Droplet, UserCheck, Activity, HeartPulse, Target, Users, Smartphone, ShieldCheck } from "lucide-react";
import equipmentImg from "@/assets/imported-equipment.png";
import saunaImg from "@/assets/steam-sauna.png";
import lockerImg from "@/assets/locker-room.png";
import juiceBarImg from "@/assets/juice-bar.png";
import scannerImg from "@/assets/body-scanner.png";
import loungeImg from "@/assets/vip-lounge.png";
import cardioImg from "@/assets/cardio-zone.png";
import functionalImg from "@/assets/functional-arena.png";
import groupImg from "@/assets/group-studios.png";
import trackingImg from "@/assets/smart-tracking.png";
import hygieneImg from "@/assets/hygienic-environment.png";
import thermalImg from "@/assets/wellness-thermal.jpg";
import recoveryImg from "@/assets/wellness-recovery.jpg";
import holisticImg from "@/assets/wellness-holistic.jpg";
import spaImg from "@/assets/wellness-spa.jpg";
import { RevealSection } from "@/hooks/useScrollReveal";

const FacilitiesEquipmentSection = () => {
    const facilities = [
        {
            icon: Dumbbell,
            title: "Elite Iron Training Zone",
            desc: "Premium free weights, power racks, advanced resistance machines, and Olympic lifting platforms designed for superior performance.",
            image: equipmentImg,
            benefits: ["Premium free weights", "Advanced resistance machines", "Olympic lifting platforms"]
        },
        {
            icon: HeartPulse,
            title: "Dedicated Cardio Zone",
            desc: "State-of-the-art cardiovascular equipment designed to improve endurance with modern tracking technology.",
            image: cardioImg,
            benefits: ["Advanced treadmills", "Elliptical trainers", "Rowing machines"]
        },
        {
            icon: Target,
            title: "Functional Training Arena",
            desc: "High-performance area built for agility and conditioning to improve real-life athletic performance.",
            image: functionalImg,
            benefits: ["Battle ropes & sleds", "Kettlebells & med balls", "TRX suspension systems"]
        },
        {
            icon: Users,
            title: "Group Training Studios",
            desc: "Spacious, well-equipped studios for yoga, Zumba, HIIT, and group strength workouts driven by community energy.",
            image: groupImg,
            benefits: ["Yoga & mobility", "Zumba & HIIT", "Energetic atmosphere"]
        },
        {
            icon: Droplet,
            title: "Steam & Sauna Suites",
            desc: "Luxury thermal suites providing the perfect environment for muscle relaxation, detoxification, and recovery after intense workouts.",
            image: saunaImg,
            benefits: ["Improved muscle recovery", "Reduced soreness", "Detoxification"]
        },
        {
            icon: Sparkles,
            title: "VIP Recovery Lounge",
            desc: "Exclusive relaxation space designed for ultimate comfort and recovery. Unwind and connect with the Phoenix community.",
            image: loungeImg,
            benefits: ["Premium coffee", "Comfortable seating", "Quiet relaxation"]
        },
        {
            icon: UserCheck,
            title: "VIP Locker Rooms",
            desc: "A private, premium space with modern amenities, secure digital storage, and luxury shower facilities.",
            image: lockerImg,
            benefits: ["Secure digital lockers", "Luxury showers", "Grooming areas"]
        },
        {
            icon: Coffee,
            title: "Elite Juice Bar",
            desc: "Fuel your body with freshly prepared protein shakes, organic smoothies, and pre/post-workout recovery blends.",
            image: juiceBarImg,
            benefits: ["Protein shakes", "Organic smoothies", "Recovery blends"]
        },
        {
            icon: Activity,
            title: "Body Composition Analysis",
            desc: "Clinical-grade insights into your physical progress allowing for tailored fitness and nutrition strategies.",
            image: scannerImg,
            benefits: ["Body fat percentage", "Muscle mass distribution", "Metabolic rate"]
        },
        {
            icon: Smartphone,
            title: "Smart Fitness Tracking",
            desc: "Modern fitness tracking technology allowing members to seamlessly monitor their progress, performance, and calories burned.",
            image: trackingImg,
            benefits: ["Workout performance", "Heart rate monitoring", "Data-driven progress"]
        },
        {
            icon: ShieldCheck,
            title: "Clean & Hygienic Environment",
            desc: "Strict hygiene standards and regular sanitization protocols across all facility areas for your absolute safety.",
            image: hygieneImg,
            benefits: ["Sanitized equipment", "Air-conditioned spaces", "Professional maintenance"]
        },
    ];

    return (
        <section id="facilities" className="section-padding bg-black relative overflow-hidden texture-grain" aria-labelledby="facilities-heading">
            {/* Background Accents */}
            <div className="absolute top-[20%] left-[-10%] w-[50%] h-[50%] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="container-max mx-auto relative z-10 px-4">
                <div className="text-center max-w-4xl mx-auto mb-24 animate-fade-in-up">
                    <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 mb-8">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-xs font-display uppercase tracking-[0.3em] text-primary font-black">
                            World-Class Standards
                        </span>
                    </div>

                    <h2 id="facilities-heading" className="font-display text-5xl md:text-7xl lg:text-[6rem] text-white leading-[0.9] mb-8 uppercase font-black tracking-tighter drop-shadow-2xl">
                        PHOENIX <span className="text-primary">FACILITIES</span>
                    </h2>
                    <p className="text-lg md:text-xl text-zinc-400 font-body leading-relaxed max-w-3xl mx-auto">
                        At Phoenix Gym, we believe that the right environment plays a crucial role in achieving exceptional fitness results. Our facility is designed to deliver a premium training experience that combines high-performance equipment, advanced recovery spaces, and luxury amenities.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    {facilities.map((fac, i) => {
                        // Create a bento box layout by varying column spans based on index
                        const isLarge = i === 0 || i === 3 || i === 6 || i === 9;
                        const colSpan = isLarge ? "lg:col-span-8" : "lg:col-span-4";

                        return (
                            <RevealSection key={fac.title} direction={i % 2 === 0 ? "left" : "right"} delay={(i % 3) * 100} className={`h-full ${colSpan}`}>
                                <div
                                    className={`group relative overflow-hidden bg-zinc-950/80 backdrop-blur-sm border border-white/10 transition-all duration-700 hover:border-primary/50 animate-fade-in-up rounded-3xl flex flex-col min-h-[32rem] h-full hover:shadow-[0_0_40px_rgba(213,255,0,0.15)] hover:-translate-y-2`}
                                >
                                    {/* Image Section */}
                                    <div className="absolute inset-0 w-full h-full overflow-hidden">
                                        <img
                                            src={fac.image}
                                            alt={fac.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out group-hover:rotate-1"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />

                                        {/* Icon Badge */}
                                        <div className="absolute top-6 right-6 w-14 h-14 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-500 z-20">
                                            <fac.icon className="w-6 h-6 text-primary drop-shadow-[0_0_10px_rgba(213,255,0,0.5)]" />
                                        </div>
                                    </div>

                                    {/* Content Section */}
                                    <div className="relative z-10 flex flex-col justify-end h-full p-8 md:p-10 pt-32">
                                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                            <h3 className="font-display text-3xl md:text-4xl text-white mb-4 uppercase font-black tracking-tight group-hover:text-primary transition-colors duration-300 drop-shadow-md">
                                                {fac.title}
                                            </h3>
                                            <p className="text-base font-body text-zinc-400 mb-8 leading-relaxed max-w-2xl opacity-90 group-hover:opacity-100 transition-opacity">
                                                {fac.desc}
                                            </p>

                                            {/* Benefits List */}
                                            <ul className="space-y-3">
                                                {fac.benefits.map((benefit, idx) => (
                                                    <li key={idx} className="flex items-center text-sm font-body text-zinc-300">
                                                        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary/10 mr-3 shrink-0 group-hover:bg-primary/20 transition-colors">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(213,255,0,0.8)]" />
                                                        </span>
                                                        {benefit}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </RevealSection>
                        );
                    })}
                </div>

                {/* --- WELLNESS SERVICES INTEGRATION --- */}
                <div className="mt-32">
                    <div className="text-center max-w-4xl mx-auto mb-16 animate-fade-in-up">
                        <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                            Ultimate Recovery
                        </span>
                        <h3 className="font-display text-4xl md:text-5xl lg:text-6xl text-white uppercase font-black tracking-tight drop-shadow-lg">
                            COMPLETE <span className="text-primary">WELLNESS STACK</span>
                        </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
                        {[
                            { title: 'STEAM BATH', subtitle: 'TRADITIONAL THERMAL THERAPY', img: thermalImg, span: 'lg:col-span-2 lg:row-span-2' },
                            { title: 'ICE BATH', subtitle: 'COLD IMMERSION RECOVERY', img: recoveryImg, span: 'lg:col-span-1 lg:row-span-1' },
                            { title: 'MASSAGE CHAIRS', subtitle: 'AUTOMATED FULL-BODY RELIEF', img: loungeImg, span: 'lg:col-span-1 lg:row-span-1' },
                            { title: 'COUPLES THERAPY', subtitle: 'SYNCHRONISED RELAXATION', img: spaImg, span: 'lg:col-span-2 lg:row-span-1' },
                            { title: 'FULL BODY MASSAGE', subtitle: 'PROFESSIONAL THERAPEUTIC TOUCH', img: spaImg, span: 'lg:col-span-1 lg:row-span-2' },
                            { title: 'ACUPRESSURE', subtitle: 'PRESSURE POINT HEALING', img: holisticImg, active: true, span: 'lg:col-span-2 lg:row-span-2' },
                            { title: 'ACUPUNCTURE', subtitle: 'CERTIFIED SYSTEMIC HEALTH', img: holisticImg, span: 'lg:col-span-1 lg:row-span-1' },
                            { title: 'VARMA HEALING', subtitle: 'ANCIENT ENERGY RESTORATION', img: recoveryImg, span: 'lg:col-span-1 lg:row-span-1' },
                            { title: 'FOOT REFLEXOLOGY', subtitle: 'TARGETED STRESS RELIEF', img: spaImg, span: 'lg:col-span-2 lg:row-span-1' },
                            { title: 'FULL SPA', subtitle: 'LUXURY HOTEL-GRADE TREATMENTS', img: spaImg, span: 'lg:col-span-1 lg:row-span-1' },
                            { title: 'NUTRITION EXPERTS', subtitle: 'PERSONALISED MEAL PLANS', img: juiceBarImg, span: 'lg:col-span-1 lg:row-span-1' },
                            { title: 'PHYSIOTHERAPISTS', subtitle: 'INJURY PREVENTION & REHAB', img: scannerImg, span: 'lg:col-span-2 lg:row-span-1' },
                            { title: 'MEDICAL CLINIC', subtitle: 'ON-SITE HEALTH SUPPORT', img: scannerImg, span: 'lg:col-span-2 lg:row-span-1' }
                        ].map((service, index) => (
                            <RevealSection key={index} direction="up" delay={(index % 4) * 100} className={`w-full h-full ${service.span || ''}`}>
                                <div
                                    className={`group relative overflow-hidden w-full h-full rounded-3xl flex items-end p-6 md:p-8 transition-all duration-700 cursor-pointer ease-out
                                    hover:-translate-y-4 hover:scale-[1.02] hover:shadow-[0_40px_80px_rgba(0,0,0,0.8)]
                                    ${service.active ? 'border-2 border-primary shadow-[0_0_30px_rgba(213,255,0,0.15)] ring-1 ring-primary/50' : 'border border-white/10 hover:border-primary/50'}`}
                                >
                                    {/* Background Image */}
                                    <div className="absolute inset-0 w-full h-full bg-zinc-900 overflow-hidden">
                                        <img
                                            src={service.img}
                                            alt={service.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out opacity-80 group-hover:opacity-100"
                                        />
                                    </div>

                                    {/* Gradient Overlay for text readability */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent group-hover:via-black/20 transition-colors duration-700" />

                                    {/* Content */}
                                    <div className="relative z-10 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                        <div className="flex items-center justify-between w-full mb-3">
                                            <h4 className={`font-display text-2xl md:text-3xl font-black uppercase tracking-tight transition-colors drop-shadow-md ${service.active ? 'text-primary' : 'text-white group-hover:text-primary'}`}>
                                                {service.title}
                                            </h4>
                                            <Sparkles size={24} className={`transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125 drop-shadow-lg ${service.active ? 'text-primary' : 'text-white/30 group-hover:text-primary'}`} />
                                        </div>
                                        <p className="font-body text-xs md:text-sm text-zinc-300 font-bold uppercase tracking-[0.2em] leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                                            {service.subtitle}
                                        </p>
                                    </div>
                                </div>
                            </RevealSection>
                        ))}
                    </div>
                </div>

                <div className="mt-32 relative overflow-hidden bg-black border border-primary/20 rounded-[2.5rem] p-10 md:p-20 text-center animate-fade-in-up max-w-5xl mx-auto group hover:border-primary/50 transition-all duration-700 hover:shadow-[0_0_80px_rgba(213,255,0,0.15)]">
                    {/* decorative glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/10 blur-[100px] rounded-full pointer-events-none group-hover:bg-primary/20 transition-all duration-700" />

                    <div className="relative z-10 w-full flex flex-col items-center justify-center">
                        <Sparkles className="w-12 h-12 text-primary mb-6 animate-pulse" />

                        <h3 className="font-display text-4xl md:text-6xl text-white uppercase font-black tracking-tighter mb-6 leading-none">
                            Experience the <br className="md:hidden" /> <span className="text-primary text-stroke">Phoenix Difference</span>
                        </h3>

                        <p className="text-lg md:text-xl text-zinc-400 font-body max-w-2xl mx-auto mb-12 leading-relaxed">
                            Phoenix Gym is more than just a gym — it's a complete fitness lifestyle destination designed for individuals who demand the best. Join Phoenix and experience a new standard of fitness excellence.
                        </p>

                        <a href="/contact" className="inline-flex items-center justify-center h-16 px-12 rounded-full bg-primary text-black font-black text-sm hover:scale-105 active:scale-95 transition-all shadow-glow-primary uppercase tracking-[0.2em] font-body hover:bg-white border border-transparent hover:border-black/10 relative overflow-hidden group/btn">
                            <span className="relative z-10">Join Phoenix Today</span>
                            <div className="absolute inset-0 bg-white translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 ease-in-out" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FacilitiesEquipmentSection;
