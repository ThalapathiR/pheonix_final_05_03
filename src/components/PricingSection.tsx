import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const PricingSection = () => {
  const plans = [
    {
      name: "Basic Plan",
      price: "5,000",
      period: "month",
      description: "Essential access to our world-class facilities",
      features: [
        "Cardio & Strength floor access",
        "Standard locker room",
        "Mobile App Access",
      ],
      popular: false,
    },
    {
      name: "Premium Plan",
      price: "12,000",
      period: "month",
      description: "Elevated experience with group training & recovery",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "Steam & Sauna access",
        "Monthly diet consultation",
      ],
      popular: true,
    },
    {
      name: "VIP / Elite Plan",
      price: "25,000",
      period: "month",
      description: "The ultimate luxury fitness & wellness lifestyle",
      features: [
        "Everything in Premium",
        "Dedicated Personal Trainer",
        "Private VIP locker room",
        "Daily body composition scan",
        "Complimentary Juice Bar",
        "Exclusive VIP Lounge access",
      ],
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="section-padding bg-black relative overflow-hidden texture-grain"
      aria-labelledby="pricing-heading"
    >
      {/* Decorative Glow */}
      <div className="absolute top-[30%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
            Membership Plans
          </span>
          <h2
            id="pricing-heading"
            className="font-display text-5xl md:text-6xl lg:text-7xl text-white font-black leading-tight mb-6 uppercase tracking-tighter"
          >
            CHOOSE YOUR <span className="text-primary">LEVEL</span>
          </h2>
          <p className="text-lg text-white/60 font-body max-w-2xl mx-auto">
            Select the membership that fits your goals. From basic access to elite VIP coaching, we have the tools for your transformation.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch mb-20">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative rounded-none p-10 transition-all duration-500 flex flex-col border-2 ${plan.popular ? "bg-primary/5 border-primary shadow-[0_0_50px_rgba(60,211,134,0.1)] scale-105 z-10" : "bg-white/5 border-white/10 hover:border-primary/50"
                }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-black px-6 py-1 text-xs font-display font-black uppercase tracking-widest">
                  MOST POPULAR
                </div>
              )}

              <div className="mb-8">
                <h3 className="font-display text-3xl text-white mb-2 uppercase font-black tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-white/50 text-sm font-body">
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-primary text-xl font-black font-display tracking-tight">Rs.</span>
                  <span className="text-6xl font-display font-black text-white tracking-tighter">
                    {plan.price}
                  </span>
                  <span className="text-white/40 text-sm font-body">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check size={18} className="text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-white/80 text-sm font-body">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 text-lg font-black uppercase tracking-widest transition-all duration-300 diagonal-cut rounded-none ${plan.popular ? "bg-primary text-black hover:bg-white" : "border-2 border-primary text-primary hover:bg-primary hover:text-black"
                  }`}
              >
                Join Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
