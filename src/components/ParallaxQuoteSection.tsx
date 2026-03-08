import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cityBg from "@/assets/city-bg.jpg";
import suitBusiness from "@/assets/suit-business.jpg";

gsap.registerPlugin(ScrollTrigger);

const ParallaxQuoteSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: -20,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.fromTo(textRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1, y: 0, duration: 1.5,
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", end: "top 20%", scrub: 1 },
        }
      );

      gsap.to(modelRef.current, {
        yPercent: -30,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1.5 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="parallax-section relative h-[80vh] flex items-center justify-center">
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform scale-110"
        style={{ backgroundImage: `url(${cityBg})` }}
      />
      <div className="absolute inset-0 bg-background/70" />
      
      <div ref={modelRef} className="absolute right-0 top-0 h-full w-1/3 opacity-20 will-change-transform hidden lg:block">
        <img src={suitBusiness} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <h2
          ref={textRef}
          className="font-display text-3xl font-light italic leading-tight tracking-wide text-foreground md:text-5xl lg:text-6xl opacity-0"
        >
          "Confidence is the best suit
          <br />
          <span className="text-gold-gradient not-italic font-medium">a man can wear.</span>"
        </h2>
      </div>
    </section>
  );
};

export default ParallaxQuoteSection;
