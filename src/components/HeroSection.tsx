import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImg from "@/assets/hero-suit.jpg";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      tl.fromTo(dividerRef.current, { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1 })
        .fromTo(titleRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2 }, "-=0.5")
        .fromTo(subtitleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, "-=0.6")
        .fromTo(btnRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4");

      gsap.to(bgRef.current, {
        yPercent: 25,
        scale: 1.08,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(overlayRef.current, {
        opacity: 0.85,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to([titleRef.current, subtitleRef.current, btnRef.current, dividerRef.current], {
        y: -60,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "25% top",
          end: "55% top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden">
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
      >
        <img 
          src={heroImg} 
          alt="Elegant man in luxury suit" 
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div ref={overlayRef} className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background/80" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div ref={dividerRef} className="luxury-divider-wide mb-10 opacity-0" />
        <div ref={titleRef} className="opacity-0">
          <p className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.5em] text-silver-light mb-4 md:text-xs">
            Aurelian — Est. 1987
          </p>
          <p className="font-sans-luxury text-[9px] font-light uppercase tracking-[0.6em] text-silver/50 mb-8">
            Bespoke Tailoring · New York
          </p>
          <h1 className="font-display text-5xl font-light tracking-[0.12em] text-foreground md:text-7xl lg:text-8xl leading-[1.1]">
            Elegance Tailored
          </h1>
          <h1 className="font-display text-5xl font-medium italic tracking-[0.08em] text-brand-gradient md:text-7xl lg:text-8xl leading-[1.1] mt-2">
            to Perfection
          </h1>
        </div>
        <p
          ref={subtitleRef}
          className="mt-8 font-sans-luxury text-[11px] font-light uppercase tracking-[0.5em] text-silver md:text-sm opacity-0"
        >
          Luxury Bespoke Suits Collection
        </p>
        <div className="mt-14 flex flex-col sm:flex-row gap-4 items-center opacity-0" ref={btnRef}>
          <a
            href="#collections"
            className="group relative inline-flex items-center gap-3 rounded-full bg-primary px-12 py-4 font-sans-luxury text-[10px] font-medium uppercase tracking-[0.35em] text-primary-foreground shadow-soft transition-all duration-500 hover:shadow-hover hover:bg-wine-light"
          >
            <span>Explore Collection</span>
            <svg className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 rounded-full border border-silver/20 px-10 py-4 font-sans-luxury text-[10px] font-medium uppercase tracking-[0.35em] text-silver transition-all duration-500 hover:border-silver/50 hover:text-foreground"
          >
            Book Appointment
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default HeroSection;
