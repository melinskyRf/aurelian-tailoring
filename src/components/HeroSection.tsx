import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImg from "@/assets/hero-suit.jpg";

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial animations
      gsap.fromTo(titleRef.current, 
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1.4, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 0.7 }
      );
      gsap.fromTo(btnRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 1.1 }
      );

      // Parallax on scroll
      gsap.to(bgRef.current, {
        yPercent: 30,
        scale: 1.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(overlayRef.current, {
        opacity: 0.9,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to([titleRef.current, subtitleRef.current, btnRef.current], {
        y: -80,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "20% top",
          end: "60% top",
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
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${heroImg})` }}
      />
      <div ref={overlayRef} className="absolute inset-0 bg-background/60" />
      
      {/* Particle texture overlay */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, hsl(var(--gold) / 0.15) 1px, transparent 0)',
        backgroundSize: '40px 40px',
      }} />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <div className="luxury-divider mb-8" />
        <h1
          ref={titleRef}
          className="font-display text-5xl font-light tracking-[0.15em] text-foreground md:text-7xl lg:text-8xl opacity-0"
        >
          Elegance Tailored
          <br />
          <span className="text-gold-gradient font-medium italic">to Perfection</span>
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 font-sans-luxury text-sm font-light uppercase tracking-[0.4em] text-muted-foreground md:text-base opacity-0"
        >
          Premium Suits Collection
        </p>
        <button
          ref={btnRef}
          className="mt-12 border border-primary/40 bg-primary/10 px-10 py-4 font-sans-luxury text-xs font-medium uppercase tracking-[0.3em] text-primary transition-all duration-500 hover:bg-primary hover:text-primary-foreground opacity-0"
        >
          Explore Collection
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
