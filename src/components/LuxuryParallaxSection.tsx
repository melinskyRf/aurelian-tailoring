import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import textureBg from "@/assets/texture-fabric.jpg";

gsap.registerPlugin(ScrollTrigger);

const LuxuryParallaxSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: -25,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.fromTo(line1Ref.current,
        { opacity: 0, x: -120 },
        {
          opacity: 1, x: 0, duration: 1.2,
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
        }
      );

      gsap.fromTo(line2Ref.current,
        { opacity: 0, x: 120 },
        {
          opacity: 1, x: 0, duration: 1.2, delay: 0.3,
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="parallax-section relative h-[70vh] flex items-center justify-center">
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform scale-125"
        style={{ backgroundImage: `url(${textureBg})` }}
      />
      <div className="absolute inset-0 bg-background/50" />

      <div className="relative z-10 text-center px-6">
        <div className="luxury-divider mx-auto mb-10" />
        <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl lg:text-7xl">
          <span ref={line1Ref} className="block opacity-0">Crafted for Men</span>
          <span ref={line2Ref} className="block mt-2 italic text-gold-gradient opacity-0">Who Lead.</span>
        </h2>
        <div className="luxury-divider mx-auto mt-10" />
      </div>
    </section>
  );
};

export default LuxuryParallaxSection;
