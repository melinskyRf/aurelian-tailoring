import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Alexander Wright",
    role: "CEO, Wright Capital",
    text: "The craftsmanship is unparalleled. Every detail speaks of true luxury and dedication to perfection.",
    rating: 5,
  },
  {
    name: "Sebastian Moore",
    role: "Creative Director",
    text: "I've never felt more confident. The fit is extraordinary — it's like wearing a second skin made of pure elegance.",
    rating: 5,
  },
  {
    name: "James Chen",
    role: "Managing Partner",
    text: "From the first consultation to the final fitting, the experience was nothing short of exceptional.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
      );

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 50, x: i % 2 === 0 ? -30 : 30 },
          {
            opacity: 1, y: 0, x: 0, duration: 0.8, delay: i * 0.2,
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 bg-background">
      <div className="container mx-auto px-6">
        <div ref={headingRef} className="mb-20 text-center opacity-0">
          <p className="font-sans-luxury text-xs font-medium uppercase tracking-[0.4em] text-primary mb-4">
            Testimonials
          </p>
          <div className="luxury-divider mx-auto mb-8" />
          <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl">
            Words of <span className="italic text-gold-gradient">Distinction</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="border border-border bg-card p-10 opacity-0 transition-all duration-500 hover:border-primary/30 hover:shadow-gold"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-lg italic leading-relaxed text-secondary-foreground mb-8">
                "{t.text}"
              </p>
              <div className="border-t border-border pt-6">
                <p className="font-display text-base tracking-wide text-foreground">{t.name}</p>
                <p className="font-sans-luxury text-[10px] uppercase tracking-[0.3em] text-muted-foreground mt-1">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
