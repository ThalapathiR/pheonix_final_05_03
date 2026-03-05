import { X, Trophy, Shield, TrendingUp, Users, Layers, Star, Zap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WhyPreferModalProps {
  open: boolean;
  onClose: () => void;
}

const WhyPreferModal = ({ open, onClose }: WhyPreferModalProps) => {
  if (!open) return null;

  const reasons = [
    {
      icon: Globe,
      title: "First & Only in India",
      desc: "No existing gym or wellness centre in India offers the complete cruise-level wellness stack — steam bath, ice bath, spa, holistic therapies, specialist clinics, AND a world-class fitness floor under one roof. This is true blue ocean positioning.",
      highlight: "First Mover Advantage",
    },
    {
      icon: Layers,
      title: "10+ Revenue Streams",
      desc: "Beyond memberships — wellness add-ons, specialist consultations, nutrition retail, corporate B2B contracts, events, and competitions. Multiple income lines provide downside protection and revenue ceiling uplift.",
      highlight: "Diversified Income",
    },
    {
      icon: TrendingUp,
      title: "Explosive Market Timing",
      desc: "India's fitness & wellness market is projected to cross USD 30 billion by 2030. Urban consumers are spending MORE on health than ever before. This investment enters at the beginning of the growth curve.",
      highlight: "$30B Market by 2030",
    },
    {
      icon: Shield,
      title: "Recession-Resilient Model",
      desc: "Health and wellness spending historically holds strong across economic downturns. With pricing tiers from Entry to VIP Elite, the centre serves diverse income brackets — maximising total addressable market.",
      highlight: "All-Income Accessibility",
    },
    {
      icon: Users,
      title: "Built-In Retention Engine",
      desc: "The Phoenix Protocol onboarding, Star Rating System, Tank Competitions, and tiered progression (Junior, Senior, Super Senior) are retention locks that drive recurring revenue month after month.",
      highlight: "Community-Driven Stickiness",
    },
    {
      icon: Trophy,
      title: "Scalable & Franchise-Ready",
      desc: "The model is engineered to be replicated. One successful centre validates the operational blueprint for Tier 1 and Tier 2 cities across India. Franchise rights alone represent a significant exit multiplier.",
      highlight: "National Rollout Potential",
    },
    {
      icon: Star,
      title: "Premium Experience at Mass Price",
      desc: "Five-star spa therapies, luxury wellness treatments, professional clinical staff — delivered at an everyday gym price. The value perception is unmatched. Members feel privileged. Retention is organic.",
      highlight: "Unbeatable Value Proposition",
    },
    {
      icon: Zap,
      title: "Strong Operational DNA",
      desc: "Certified trainers, dedicated facility managers, housekeeping, security, clinical staff, and equipment maintenance teams. Operational excellence from Day 1 ensures trust, safety, and premium brand reputation.",
      highlight: "Professional Infrastructure",
    },
  ];

  const stats = [
    { value: "$5.6T", label: "Global Wellness Industry" },
    { value: "$30B", label: "India Market 2030" },
    { value: "10+", label: "Revenue Streams" },
    { value: "0", label: "Direct Competitors" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl border border-primary/30 bg-card shadow-[0_0_100px_rgba(212,175,55,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-md border-b border-white/5 p-6 md:p-10 flex items-start justify-between">
          <div>
            <span className="text-xs font-body uppercase tracking-widest text-primary mb-2 block font-bold">
              Investor Advantage
            </span>
            <h2 className="font-display text-3xl md:text-5xl text-foreground leading-tight drop-shadow-md">
              WHY PREFER <span className="text-primary">PHOENIX GYM</span>
            </h2>
            <p className="text-muted-foreground font-body text-sm mt-3 max-w-xl leading-relaxed">
              8 compelling reasons why this is India's most investable fitness & wellness opportunity right now.
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 flex-shrink-0 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-white/5 transition-all"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border-b border-white/5">
          {stats.map((s) => (
            <div key={s.label} className="bg-card p-6 flex flex-col items-center justify-center text-center">
              <p className="font-display text-3xl md:text-4xl text-primary drop-shadow-md">{s.value}</p>
              <p className="text-[10px] text-foreground/70 font-body uppercase tracking-widest mt-2 font-bold">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Reasons Grid */}
        <div className="p-6 md:p-10 grid md:grid-cols-2 gap-6 bg-background">
          {reasons.map((r, i) => (
            <article
              key={r.title}
              className="group rounded-2xl border border-white/5 bg-card/50 p-8 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 shadow-xl"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-background border border-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors shadow-glow-secondary mt-1">
                  <r.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-2xl text-foreground mb-3">{r.title}</h3>
                  <span className="inline-block text-[10px] font-body uppercase font-bold tracking-widest text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full mb-4">
                    {r.highlight}
                  </span>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Footer */}
        <div className="sticky bottom-0 bg-card/95 backdrop-blur-md border-t border-white/5 p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground font-body text-sm text-center sm:text-left leading-relaxed">
            <span className="text-foreground font-bold italic">This is not just a gym.</span><br />This is India's first complete wellness destination — built for scale.
          </p>
          <div className="flex gap-4 flex-shrink-0 w-full sm:w-auto">
            <Button
              variant="outline"
              className="h-12 px-6 rounded-full border-white/10 flex-1 sm:flex-none"
              onClick={onClose}
            >
              Close
            </Button>
            <Button
              variant="default"
              className="h-12 px-8 rounded-full shadow-glow-primary font-bold flex-1 sm:flex-none hover:scale-105 transition-transform"
              onClick={() => {
                onClose();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Partner With Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyPreferModal;

