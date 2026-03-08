import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";
import aurelianLogo from "@/assets/aurelian-logo.png";

gsap.registerPlugin(ScrollTrigger);

const navItems = ["Collections", "Atelier", "About", "Contact"];

const NavigationBar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 }
      );
    });

    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 opacity-0 ${
        scrolled
          ? "border-b border-border/40 bg-background/90 backdrop-blur-xl py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="#" className="flex items-center">
          <img src={aurelianLogo} alt="Aurelian" className="h-10 md:h-12 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-12">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.3em] text-silver-dark transition-colors duration-300 hover:text-primary"
            >
              {item}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-4 border border-primary/30 rounded-full px-6 py-2.5 font-sans-luxury text-[9px] font-medium uppercase tracking-[0.25em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            Book Appointment
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground p-1"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/20 bg-background/98 backdrop-blur-xl px-6 py-10">
          <div className="space-y-1">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block py-4 font-sans-luxury text-xs uppercase tracking-[0.3em] text-silver transition-colors hover:text-primary border-b border-border/10"
              >
                {item}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 block text-center border border-primary/30 px-6 py-3 font-sans-luxury text-[10px] font-medium uppercase tracking-[0.25em] text-primary"
          >
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  );
};

export default NavigationBar;
