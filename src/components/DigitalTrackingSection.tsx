import { MonitorSmartphone, ScanFace, Activity, TrendingUp } from "lucide-react";
import bodyScannerImg from "@/assets/body-scanner.png";
import calorieTrackingImg from "@/assets/calorie-tracking.png";
import analyticsImg from "@/assets/performance-analytics.png";
import gymAppImg from "@/assets/gym-app.png";

const DigitalTrackingSection = () => {
    const trackingFeatures = [
        {
            icon: ScanFace,
            title: "Clinical Body Scanner",
            desc: "Precise 3D mapping for muscle mass and body fat percentage.",
            image: bodyScannerImg
        },
        {
            icon: Activity,
            title: "Real-Time Tracking",
            desc: "Live calorie and heart rate data synced to your personal profile.",
            image: calorieTrackingImg
        },
        {
            icon: TrendingUp,
            title: "Performance Analytics",
            desc: "Comprehensive dashboards for metrics and progressive overload.",
            image: analyticsImg
        },
        {
            icon: MonitorSmartphone,
            title: "Phoenix Gym App",
            desc: "Manage your entire fitness ecosystem right from your pocket.",
            image: gymAppImg
        },
    ];

    return (
        <section id="tracking" className="section-padding bg-black relative overflow-hidden texture-grain" aria-labelledby="tracking-heading">
            <div className="container-max mx-auto relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
                    <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
                        Data-Driven Results
                    </span>
                    <h2 id="tracking-heading" className="font-display text-5xl md:text-7xl text-white leading-tight mb-6 uppercase font-black tracking-tighter">
                        DIGITAL <span className="text-primary">PRECISION</span>
                    </h2>
                    <p className="text-lg text-white/60 font-body">
                        What gets measured gets managed. We use elite tech to optimize your journey.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {trackingFeatures.map((feat, i) => (
                        <div
                            key={feat.title}
                            className="bg-white/5 border border-white/10 overflow-hidden hover:border-primary transition-all duration-500 group animate-fade-in-up"
                            style={{ animationDelay: `${i * 100}ms` }}
                        >
                            <div className="h-48 overflow-hidden relative">
                                <img src={feat.image} alt={feat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                                <div className="absolute bottom-4 left-4 w-12 h-12 bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center">
                                    <feat.icon className="w-6 h-6 text-primary" />
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-display text-2xl text-white mb-2 uppercase font-black tracking-tight">{feat.title}</h3>
                                <p className="text-white/50 font-body text-sm leading-relaxed">
                                    {feat.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DigitalTrackingSection;
