import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import suitBusiness from "@/assets/suit-business.jpg";
import suitWedding from "@/assets/suit-wedding.jpg";
import suitClassic from "@/assets/suit-classic.jpg";
import suitModern from "@/assets/suit-modern.jpg";

gsap.registerPlugin(ScrollTrigger);

const collections = [
  { name: "Business", image: suitBusiness, desc: "Command the boardroom" },
  { name: "Wedding", image: suitWedding, desc: "Your perfect day" },
  { name: "Classic", image: suitClassic, desc: "Timeless elegance" },
  { name: "Modern", image: suitModern, desc: "Contemporary edge" },
];

const CollectionsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
        }
      );

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 80, scale: 0.9 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.8, delay: i * 0.15,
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
            Our Collections
          </p>
          <div className="luxury-divider mx-auto mb-8" />
          <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl">
            Curated <span className="italic text-gold-gradient">Excellence</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {collections.map((col, i) => (
            <div
              key={col.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="group relative cursor-pointer overflow-hidden opacity-0"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={col.image}
                  alt={`${col.name} suit collection`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                <p className="font-sans-luxury text-[10px] uppercase tracking-[0.3em] text-primary mb-2">
                  {col.desc}
                </p>
                <h3 className="font-display text-2xl tracking-wide text-foreground">
                  {col.name}
                </h3>
                <div className="mt-3 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
