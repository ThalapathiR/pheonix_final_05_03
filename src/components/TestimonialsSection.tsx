import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: "Michael Chen",
      role: "Powerlifter",
      rating: 5,
      content: "Phoenix Gym completely transformed my approach to training. The raw industrial energy and the 100% imported gear are second to none. I've hit PRs I never thought possible.",
      stats: "Lost 30 lbs"
    },
    {
      name: "Jessica Martinez",
      role: "Figure Athlete",
      rating: 5,
      content: "The culture here is built on respect and hard work. The coaching protocol ensures you're never just another number. It's the only place for serious athletes.",
      stats: "+15% Muscle Mass"
    },
    {
      name: "David Thompson",
      role: "Strength Coach",
      rating: 5,
      content: "As a professional, I've seen many facilities, but the biomechanical precision of the equipment here is world-class. It's an elite environment for peak performance.",
      stats: "Elite Tier"
    },
  ];

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="section-padding bg-black texture-grain"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-max mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-display uppercase tracking-[0.3em] text-primary mb-4 block font-black">
            Athlete Results
          </span>
          <h2
            id="testimonials-heading"
            className="font-display text-5xl md:text-6xl text-white leading-tight font-black uppercase tracking-tighter"
          >
            REAL <span className="text-primary">TRANSFORMATIONS</span>
          </h2>
          <p className="text-lg text-white/60 font-body">
            Raw feedback from the athletes who dominate our floor every single day.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative bg-white/5 border border-white/10 p-12 md:p-20 diagonal-cut overflow-hidden">
            <div className="absolute top-10 right-10 opacity-10">
              <Quote size={120} className="text-primary" />
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="flex gap-2 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={24} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-2xl md:text-3xl text-white font-display font-bold leading-relaxed mb-12 italic uppercase tracking-tight">
                "{testimonials[activeIndex].content}"
              </p>

              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-primary/20 border-2 border-primary flex items-center justify-center mb-6">
                  <span className="font-display text-3xl text-primary font-black">
                    {testimonials[activeIndex].name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-display text-2xl text-white font-black uppercase tracking-wider">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-sm font-display text-primary uppercase tracking-[0.2em] font-bold">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Badge */}
            <div className="absolute bottom-10 right-10 bg-primary text-black px-6 py-2 font-display font-black uppercase tracking-widest text-sm">
              {testimonials[activeIndex].stats}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-12">
            <button
              onClick={prevSlide}
              className="w-16 h-16 border-2 border-primary/30 text-primary hover:bg-primary hover:text-black transition-all flex items-center justify-center font-black"
            >
              <ChevronLeft size={32} />
            </button>

            <div className="flex gap-4">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2 transition-all duration-300 ${index === activeIndex ? "bg-primary w-12" : "bg-white/20 w-4"}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-16 h-16 border-2 border-primary/30 text-primary hover:bg-primary hover:text-black transition-all flex items-center justify-center font-black"
            >
              <ChevronRight size={32} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
