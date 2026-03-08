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
  const dividerTopRef = useRef<HTMLDivElement>(null);
  const dividerBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: -20,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: "top 55%" },
      });

      tl.fromTo(dividerTopRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.8 })
        .fromTo(line1Ref.current, { opacity: 0, x: -80 }, { opacity: 1, x: 0, duration: 1 }, "-=0.3")
        .fromTo(line2Ref.current, { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 1 }, "-=0.6")
        .fromTo(dividerBottomRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.8 }, "-=0.3");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="parallax-section relative h-[70vh] flex items-center justify-center">
      <div ref={bgRef} className="absolute inset-0 will-change-transform scale-125">
        <img src={textureBg} alt="" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-background/55" />

      <div className="relative z-10 text-center px-6">
        <div ref={dividerTopRef} className="luxury-divider-wide mx-auto mb-10 origin-center" />
        <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl lg:text-7xl">
          <span ref={line1Ref} className="block opacity-0">Crafted for Men</span>
          <span ref={line2Ref} className="block mt-3 italic text-brand-gradient opacity-0">Who Lead.</span>
        </h2>
        <div ref={dividerBottomRef} className="luxury-divider-wide mx-auto mt-10 origin-center" />
      </div>
    </section>
  );
};

export default LuxuryParallaxSection;
