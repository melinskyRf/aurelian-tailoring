import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import tailoringImg from "@/assets/tailoring.jpg";

gsap.registerPlugin(ScrollTrigger);

const TailoringSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imgRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%", end: "top 25%", scrub: 1 },
        }
      );

      gsap.fromTo(textRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 65%", end: "top 25%", scrub: 1 },
        }
      );

      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1, duration: 1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 50%" },
        }
      );

      gsap.to(imgRef.current, {
        yPercent: -10,
        scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 overflow-hidden bg-charcoal-dark">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-16 lg:gap-24 md:grid-cols-2">
          <div ref={imgRef} className="relative overflow-hidden rounded-2xl opacity-0">
            <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl" />
            <img
              src={tailoringImg}
              alt="Master tailor crafting a luxury suit"
              className="relative w-full object-cover shadow-luxury rounded-2xl"
            />
          </div>
          <div ref={textRef} className="opacity-0">
            <p className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.5em] text-primary mb-4">
              The Aurelian Craft
            </p>
            <div ref={lineRef} className="luxury-divider-wide mb-10 origin-left" />
            <h2 className="font-display text-3xl font-light leading-[1.2] tracking-wide text-foreground md:text-5xl">
              Where Tradition
              <br />
              <span className="italic text-brand-gradient">Meets Mastery</span>
            </h2>
            <p className="mt-8 font-body text-lg leading-relaxed text-secondary-foreground md:text-xl max-w-md">
              Every Aurelian suit begins with a personal consultation — understanding your silhouette, 
              your style and your story. Our master artisans then bring your vision to life 
              using the finest fabrics from Italy, England and Japan.
            </p>
            <p className="mt-4 font-body text-lg leading-relaxed text-muted-foreground md:text-xl max-w-md">
              Over 80 hours of handwork. 40 precise measurements. One flawless result.
            </p>
            <a
              href="#"
              className="mt-10 inline-flex items-center gap-2 font-sans-luxury text-[10px] font-medium uppercase tracking-[0.3em] text-primary transition-all duration-300 hover:gap-3"
            >
              Our Process
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TailoringSection;
