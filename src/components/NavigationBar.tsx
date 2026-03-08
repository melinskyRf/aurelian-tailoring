import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const NavigationBar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
      );

      ScrollTrigger.create({
        start: "top -80",
        onUpdate: (self) => {
          if (navRef.current) {
            if (self.direction === 1) {
              gsap.to(navRef.current, { y: -100, duration: 0.3 });
            } else {
              gsap.to(navRef.current, { y: 0, duration: 0.3 });
            }
          }
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border/30 bg-background/80 backdrop-blur-md opacity-0"
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-5">
        <a href="#" className="font-display text-xl tracking-[0.2em] text-foreground">
          MAISON <span className="text-gold-gradient">NOIR</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {["Collections", "Atelier", "About", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-primary"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-border/30 bg-background/95 backdrop-blur-md px-6 py-8">
          {["Collections", "Atelier", "About", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="block py-3 font-sans-luxury text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-primary"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default NavigationBar;
