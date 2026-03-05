import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
      aria-label="Hero section"
    >
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={heroBg}
          alt="Phoenix Gym Hero"
          className="w-full h-full object-cover animate-image-pan"
          style={{ transformOrigin: "center center" }}
        />
        {/* Lighter, softer gradients to keep the image clearly visible while maintaining text legibility */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent lg:w-3/4" />
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10 container-max mx-auto px-6 md:px-12 pt-28 pb-32 lg:pb-40">
        <div className="max-w-5xl lg:mx-0 mx-auto text-center lg:text-left">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6 lg:mb-8 animate-fade-in-up backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-xs font-display uppercase tracking-[0.3em] text-primary font-bold">
              Premium Fitness Destination
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display leading-[0.85] mb-6 lg:mb-8 animate-fade-in-up transform-gpu">
            <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] text-white uppercase font-black tracking-tighter drop-shadow-2xl">
              UNLEASH YOUR
            </span>
            <span className="block text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] uppercase font-black tracking-tighter text-stroke text-primary drop-shadow-[0_0_30px_rgba(213,255,0,0.3)] mt-2">
              TRUE STRENGTH
            </span>
          </h1>

          {/* Subheading */}
          <div className="mb-10 animate-fade-in-up max-w-3xl mx-auto lg:mx-0" style={{ animationDelay: '100ms' }}>
            <p className="text-lg md:text-xl text-zinc-300 font-body leading-relaxed mb-6">
              Train in a world-class fitness environment built for strength, performance, and transformation.
            </p>
            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm font-display uppercase tracking-[0.2em] text-zinc-500 font-bold justify-center lg:justify-start">
              <span>POWER</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <span>PRESTIGE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
              <span>PERFORMANCE</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-5 animate-fade-in-up justify-center lg:justify-start" style={{ animationDelay: '200ms' }}>
            <a
              href="/facilities"
              className="group relative inline-flex items-center justify-center h-16 px-10 rounded-full bg-primary text-black font-black uppercase tracking-[0.1em] text-sm overflow-hidden w-full sm:w-auto transition-transform hover:scale-105 shadow-[0_0_40px_rgba(213,255,0,0.3)]"
            >
              <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              <span className="relative z-10 transition-colors duration-300">Explore Facilities</span>
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center h-16 px-10 rounded-full border-2 border-white/20 text-white font-bold uppercase tracking-[0.1em] text-sm active:scale-95 transition-all w-full sm:w-auto hover:border-primary hover:text-primary hover:bg-primary/5"
            >
              Join Phoenix
            </a>
          </div>
        </div>
      </div>

      {/* Modern Bottom Bar */}
      <div className="absolute bottom-0 left-0 w-full z-20 border-t border-white/10 bg-black/50 backdrop-blur-xl py-6 hidden lg:block">
        <div className="container-max mx-auto px-8 flex justify-between items-center opacity-70">
          {[
            { label: "Elite Gear", value: "Imported from Italy" },
            { label: "Active Members", value: "2,500+" },
            { label: "Recovery", value: "Full Wellness Stack" },
            { label: "Expertise", value: "25+ Certified Pros" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className="text-[10px] text-zinc-500 font-body uppercase tracking-[0.2em] font-bold">{stat.label}</span>
              <span className="text-sm font-display text-white uppercase tracking-wider font-black">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
