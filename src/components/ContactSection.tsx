import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: [
        "3rd Floor, Srinivasha complex,",
        "94 Avinashi Rd, Peelamedu",
        "Coimbatore, TN 641004",
      ],
    },
    {
      icon: Phone,
      title: "Contact",
      details: ["+91 9524295060"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@phoenixgym.com"],
    },
    {
      icon: Clock,
      title: "VIP Hours",
      details: ["24/7 Access for Elite Members", "General: 5AM - 11PM"],
    },
  ];

  return (
    <section id="contact" className="section-padding bg-background relative overflow-hidden texture-grain" aria-labelledby="contact-heading">
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="container-max mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-sm font-body uppercase tracking-wider text-primary mb-4 block font-bold">
            Connect With Us
          </span>
          <h2 id="contact-heading" className="font-display text-4xl md:text-5xl lg:text-7xl text-foreground leading-tight mb-6 drop-shadow-md">
            START YOUR <span className="text-primary">LEGACY</span>
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Schedule a private tour of our facilities or connect with our membership concierge.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactInfo.map((item, i) => (
                <div key={item.title} className="card-glass rounded-[2rem] p-8 flex items-start gap-6 border-white/5 hover:border-primary/40 transition-colors animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
                  <div className="w-14 h-14 rounded-full bg-background border border-primary/20 flex items-center justify-center flex-shrink-0 shadow-glow-secondary">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-foreground mb-2">{item.title}</h3>
                    {item.details.map((detail, index) => (
                      <p key={index} className="text-muted-foreground font-body text-sm leading-relaxed">{detail}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <Button
              className="w-full h-16 rounded-[2rem] bg-[#25D366] hover:bg-[#1DA851] text-white font-bold text-lg flex items-center justify-center gap-3 transition-transform hover:scale-105 animate-fade-in-up delay-500 shadow-[0_0_30px_rgba(37,211,102,0.3)]"
              onClick={() => window.open('https://wa.me/919524295060', '_blank')}
            >
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </Button>
          </div>

          <div className="lg:col-span-7 animate-fade-in-up delay-300">
            <form className="card-glass rounded-[2rem] p-10 space-y-8 border-primary/20 shadow-[0_0_50px_rgba(212,175,55,0.05)] relative overflow-hidden" aria-label="Contact form">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] rounded-full pointer-events-none" />

              <h3 className="font-display text-3xl mb-2">Membership Inquiry</h3>
              <p className="text-muted-foreground font-body text-sm mb-8">Fill out the form below and our concierge will contact you shortly.</p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-body font-bold uppercase tracking-widest text-foreground/80">Full Name</label>
                  <input type="text" id="name" className="w-full px-5 py-4 rounded-xl bg-background border border-white/10 text-foreground font-body focus:outline-none focus:border-primary transition-colors focus:shadow-glow-primary" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-xs font-body font-bold uppercase tracking-widest text-foreground/80">Phone Number</label>
                  <input type="tel" id="phone" className="w-full px-5 py-4 rounded-xl bg-background border border-white/10 text-foreground font-body focus:outline-none focus:border-primary transition-colors focus:shadow-glow-primary" placeholder="+91 00000 00000" required />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-xs font-body font-bold uppercase tracking-widest text-foreground/80">Email Address</label>
                <input type="email" id="email" className="w-full px-5 py-4 rounded-xl bg-background border border-white/10 text-foreground font-body focus:outline-none focus:border-primary transition-colors focus:shadow-glow-primary" placeholder="john@example.com" required />
              </div>
              <div className="space-y-2">
                <label htmlFor="interest" className="text-xs font-body font-bold uppercase tracking-widest text-foreground/80">Primary Interest</label>
                <select id="interest" className="w-full px-5 py-4 rounded-xl bg-background border border-white/10 text-foreground font-body focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option value="vip">VIP Elite Membership</option>
                  <option value="premium">Premium Membership</option>
                  <option value="basic">Basic Membership</option>
                  <option value="pt">Personal Training</option>
                </select>
              </div>
              <Button type="submit" className="w-full h-16 rounded-xl font-bold text-lg shadow-glow-primary hover:scale-[1.02] transition-transform">
                Request Information
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

