import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://www.instagram.com/phoenix_gym_hopes/reels/", label: "Instagram" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
  ];

  return (
    <footer className="bg-black border-t border-white/10">

      {/* MAIN FOOTER */}
      <div className="container-max mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* BRAND */}
          <div>
            <h2 className="font-display text-3xl font-black text-primary uppercase mb-6">
              PHOENIX <span className="text-white">GYM</span>
            </h2>

            <p className="text-white/60 leading-relaxed mb-6">
              A premium fitness destination designed for serious athletes and
              individuals committed to transforming their body, strength, and
              lifestyle.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-white/10 bg-white/5 text-white/60 hover:bg-primary hover:text-black hover:border-primary transition"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>

            <ul className="space-y-3 text-white/60">
              <li><a href="/" className="hover:text-primary transition">Home</a></li>
              <li><a href="/services" className="hover:text-primary transition">Fitness Services</a></li>
              <li><a href="/trainers" className="hover:text-primary transition">Our Trainers</a></li>
              <li><a href="/nutrition" className="hover:text-primary transition">Nutrition</a></li>
              <li><a href="/contact" className="hover:text-primary transition">Contact</a></li>
            </ul>
          </div>

          {/* TRAINING */}
          <div>
            <h3 className="text-lg font-bold mb-6">Programs</h3>

            <ul className="space-y-3 text-white/60">
              <li>Personal Training</li>
              <li>Weight Training</li>
              <li>CrossFit</li>
              <li>Boxing & MMA</li>
              <li>Body Transformation</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>

            <div className="space-y-4 text-white/60">

              <div className="flex gap-3">
                <MapPin size={18} className="text-primary mt-1" />
                <p>
                  3rd Floor, Srinivasha complex<br />
                  94, Avinashi Rd, opp. Chennai mobiles<br />
                  Peelamedu, Coimbatore<br />
                  Tamil Nadu 641004
                </p>
              </div>

              <div className="flex gap-3 items-center">
                <Phone size={18} className="text-primary" />
                <p>+91 9524295060</p>
              </div>

              <div className="flex gap-3 items-center">
                <Mail size={18} className="text-primary" />
                <p>info@phoenixgym.com</p>
              </div>

              <p className="text-primary font-semibold">
                Hours: Opens 5:00 AM
              </p>

            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="container-max mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-white/40 text-sm text-center md:text-left">
            © {currentYear} Phoenix Gym. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-white/40 text-sm">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms</a>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;