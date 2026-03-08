import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cityBg from "@/assets/city-bg.jpg";

gsap.registerPlugin(ScrollTrigger);

const ParallaxQuoteSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: -20,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.fromTo(quoteRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, duration: 1.5,
          scrollTrigger: { trigger: sectionRef.current, start: "top 55%", end: "top 15%", scrub: 1 },
        }
      );

      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1, duration: 1.2,
          scrollTrigger: { trigger: sectionRef.current, start: "top 50%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="parallax-section relative h-[80vh] flex items-center justify-center">
      <div ref={bgRef} className="absolute inset-0 will-change-transform scale-110">
        <img src={cityBg} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-background/75" />

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <div ref={lineRef} className="luxury-divider-wide mx-auto mb-12 origin-center" />
        <div ref={quoteRef} className="opacity-0">
          <p className="font-sans-luxury text-[9px] font-medium uppercase tracking-[0.6em] text-silver mb-8">
            Philosophy
          </p>
          <h2 className="font-display text-3xl font-light italic leading-[1.3] tracking-wide text-foreground md:text-5xl lg:text-6xl">
            "Confidence is the best suit
            <br />
            <span className="text-brand-gradient not-italic font-medium">a man can wear."</span>
          </h2>
          <p className="mt-8 font-sans-luxury text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
            — Maison Noir
          </p>
        </div>
      </div>
    </section>
  );
};

export default ParallaxQuoteSection;
