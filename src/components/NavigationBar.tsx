import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, X } from "lucide-react";
import aurelianLogo from "@/assets/aurelian-logo.png";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Suits", href: "#collections" },
  { label: "Collections", href: "#atelier" },
  { label: "Accessories", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const NavigationBar = () => {
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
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

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      if (overlayRef.current) {
        const links = overlayRef.current.querySelectorAll(".mobile-nav-link");
        gsap.fromTo(
          links,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: "power2.out", delay: 0.15 }
        );
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        ref={navRef}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 opacity-0 ${
          scrolled
            ? "bg-[#010101]/95 backdrop-blur-xl py-3 shadow-[0_2px_20px_rgba(180,100,120,0.06)]"
            : "bg-transparent py-5"
        }`}
        style={{ borderBottom: scrolled ? "1px solid rgba(180,100,120,0.12)" : "none" }}
      >
        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Left — Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={aurelianLogo}
              alt="Aurelian"
              className="h-9 md:h-11 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Center — Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative py-1 font-sans-luxury text-[11px] font-medium uppercase tracking-[0.28em] text-[#e0e0e0] transition-colors duration-300 hover:text-[#e091a3] group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right — CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden md:inline-flex border border-[#D4AF37]/50 rounded-none px-7 py-2.5 font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] transition-all duration-400 hover:bg-[#D4AF37] hover:text-[#010101] hover:border-[#D4AF37]"
            >
              Book a Fitting
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-[#D4AF37] transition-colors duration-300 hover:text-[#e8cc6e]"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <div
        ref={overlayRef}
        className={`fixed inset-0 z-40 bg-[#010101] flex flex-col items-center justify-center transition-all duration-500 lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="mobile-nav-link font-display text-2xl sm:text-3xl uppercase tracking-[0.2em] text-[#e0e0e0] transition-colors duration-300 hover:text-[#D4AF37] opacity-0"
            >
              {item.label}
            </a>
          ))}

          <div className="mt-6 luxury-divider-wide mx-auto opacity-40" />

          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 border border-[#D4AF37]/50 px-10 py-3 font-sans-luxury text-[11px] font-semibold uppercase tracking-[0.25em] text-[#D4AF37] transition-all duration-400 hover:bg-[#D4AF37] hover:text-[#010101] hover:border-[#D4AF37]"
          >
            Book a Fitting
          </a>
        </div>
      </div>
    </>
  );
};

export default NavigationBar;
