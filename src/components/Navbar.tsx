import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Experience", href: "/facilities" },
    {
      label: "Wellness",
      dropdown: [
        { label: "Programs", href: "/fitness-services" },
        { label: "Nutrition", href: "/nutrition" },
        { label: "Trainers", href: "/trainers" },
      ]
    },
    { label: "Workout Library", href: "/workout-library" },
    { label: "Packages", href: "/packages" },
    { label: "Invest", href: "/why-invest" },
    { label: "Contact", href: "/contact" },
  ];

  const scrollTo = (href: string) => {
    setIsMobileMenuOpen(false);
    setOpenMobileDropdown(null);

    if (href.startsWith("/") && !href.includes("#")) {
      navigate(href);
      return;
    }

    if (location.pathname !== "/" && href.includes("/#")) {
      navigate(href);
      return;
    }

    const id = href.replace("/#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown(openMobileDropdown === label ? null : label);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-background/90 backdrop-blur-xl border-b border-white/5 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "bg-transparent py-6"}`}>
      <nav className="container-max mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-12">
          <button onClick={() => navigate("/")} className="flex items-center gap-3 group">
            <span className="font-display text-2xl text-primary font-black tracking-tighter drop-shadow-lg">PHOENIX <span className="text-white">GYM</span></span>
          </button>

          <ul className="hidden xl:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.label} className="relative group">
                {item.href ? (
                  <button
                    onClick={() => scrollTo(item.href!)}
                    className="font-body text-[11px] uppercase tracking-[0.2em] text-foreground/80 hover:text-primary transition-all duration-300 font-bold relative flex items-center gap-1"
                  >
                    {item.label}
                    <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full shadow-glow-primary" />
                  </button>
                ) : (
                  <div className="flex items-center gap-1 font-body text-[11px] uppercase tracking-[0.2em] text-foreground/80 hover:text-primary transition-all duration-300 font-bold cursor-pointer py-2">
                    {item.label}
                    <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />

                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-card/95 backdrop-blur-xl border border-white/10 rounded-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col p-2 shadow-2xl">
                      {item.dropdown?.map((dropItem) => (
                        <button
                          key={dropItem.href}
                          onClick={() => scrollTo(dropItem.href)}
                          className="text-left px-4 py-3 hover:bg-primary/10 rounded-xl text-[10px] uppercase tracking-widest text-foreground hover:text-primary transition-colors font-bold"
                        >
                          {dropItem.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <Button variant="default" className="rounded-full px-8 hover:scale-105 transition-transform duration-300 shadow-glow-primary text-primary-foreground font-bold" onClick={() => scrollTo("/#pricing")}>
              Join Now
            </Button>
          </div>

          <button className="xl:hidden text-foreground p-2 hover:text-primary transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="xl:hidden mt-6 rounded-[2rem] overflow-hidden bg-background/95 backdrop-blur-3xl border border-white/10 animate-fade-in shadow-2xl max-h-[80vh] overflow-y-auto">
            <ul className="flex flex-col py-4">
              {navItems.map((item) => (
                <li key={item.label} className="border-b border-white/5 last:border-0">
                  {item.href ? (
                    <button
                      onClick={() => scrollTo(item.href!)}
                      className="block w-full text-left py-4 px-6 font-body text-[11px] uppercase tracking-[0.3em] text-foreground/90 hover:text-primary hover:bg-white/5 transition-colors font-bold"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <div>
                      <button
                        onClick={() => toggleMobileDropdown(item.label)}
                        className="flex items-center justify-between w-full py-4 px-6 font-body text-[11px] uppercase tracking-[0.3em] text-foreground/90 hover:text-primary hover:bg-white/5 transition-colors font-bold"
                      >
                        {item.label}
                        <ChevronDown size={16} className={`transition-transform duration-300 ${openMobileDropdown === item.label ? 'rotate-180 text-primary' : ''}`} />
                      </button>
                      {openMobileDropdown === item.label && (
                        <div className="bg-black/20 py-2">
                          {item.dropdown?.map((dropItem) => (
                            <button
                              key={dropItem.href}
                              onClick={() => scrollTo(dropItem.href)}
                              className="block w-full text-left py-3 px-10 font-body text-[10px] uppercase tracking-[0.2em] text-foreground/60 hover:text-primary hover:bg-white/5 transition-colors font-semibold"
                            >
                              {dropItem.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </li>
              ))}

              <div className="px-6 pt-6 flex flex-col gap-3 pb-4">
                <Button variant="default" className="w-full rounded-xl font-bold h-12 shadow-glow-primary" onClick={() => scrollTo("/#pricing")}>
                  Join Now
                </Button>
              </div>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;

