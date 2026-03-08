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
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
      );

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40, x: i === 0 ? -20 : i === 2 ? 20 : 0 },
          {
            opacity: 1, y: 0, x: 0, duration: 0.7, delay: i * 0.15,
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
          <p className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.5em] text-primary mb-4">
            Testimonials
          </p>
          <div className="luxury-divider-wide mx-auto mb-8" />
          <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl">
            Words of <span className="italic text-brand-gradient">Distinction</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="glass-card rounded-2xl p-10 opacity-0 shadow-soft transition-all duration-700 hover:border-primary/25 hover:shadow-glow hover:-translate-y-1.5"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-lg italic leading-relaxed text-secondary-foreground mb-10">
                "{t.text}"
              </p>
              <div className="border-t border-border/50 pt-6">
                <p className="font-display text-sm tracking-wider text-foreground">{t.name}</p>
                <p className="font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-muted-foreground mt-1.5">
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
