import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import tailoringImg from "@/assets/tailoring.jpg";

gsap.registerPlugin(ScrollTrigger);

const TailoringSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imgRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", end: "top 30%", scrub: 1 },
        }
      );

      gsap.fromTo(textRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%", end: "top 30%", scrub: 1 },
        }
      );

      // Parallax bg
      gsap.to(imgRef.current, {
        yPercent: -15,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden bg-charcoal-dark">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <div ref={imgRef} className="overflow-hidden opacity-0">
            <img
              src={tailoringImg}
              alt="Master tailor crafting a luxury suit"
              className="w-full object-cover shadow-luxury"
            />
          </div>
          <div ref={textRef} className="opacity-0">
            <p className="font-sans-luxury text-xs font-medium uppercase tracking-[0.4em] text-primary mb-6">
              The Art of Tailoring
            </p>
            <div className="luxury-divider mb-8" />
            <h2 className="font-display text-4xl font-light leading-tight tracking-wide text-foreground md:text-5xl">
              Where Tradition
              <br />
              <span className="italic text-gold-gradient">Meets Mastery</span>
            </h2>
            <p className="mt-8 font-body text-lg leading-relaxed text-muted-foreground md:text-xl">
              Each suit is meticulously handcrafted by master artisans with decades of experience, 
              using only the finest fabrics sourced from the world's most prestigious mills. 
              Every stitch tells a story of dedication to perfection.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TailoringSection;
