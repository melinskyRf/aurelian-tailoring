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
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
      );

      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 60, scale: 0.95 },
          {
            opacity: 1, y: 0, scale: 1, duration: 0.7, delay: i * 0.12,
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="collections" ref={sectionRef} className="relative py-32 md:py-48 bg-background">
      <div className="container mx-auto px-6">
        <div ref={headingRef} className="mb-20 text-center opacity-0">
          <p className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.5em] text-primary mb-4">
            Our Collections
          </p>
          <div className="luxury-divider-wide mx-auto mb-8" />
          <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl">
            Curated <span className="italic text-brand-gradient">Excellence</span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {collections.map((col, i) => (
            <div
              key={col.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="group relative cursor-pointer overflow-hidden rounded-2xl opacity-0 shadow-soft transition-all duration-700 hover:shadow-hover hover:-translate-y-2"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-2xl">
                <img
                  src={col.image}
                  alt={`${col.name} suit collection`}
                  className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-85" />
              
              {/* Category label */}
              <div className="absolute top-6 left-6">
                <span className="font-sans-luxury text-[9px] font-medium uppercase tracking-[0.4em] text-silver/60">
                  Collection
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                <p className="font-sans-luxury text-[9px] uppercase tracking-[0.4em] text-primary mb-3">
                  {col.desc}
                </p>
                <h3 className="font-display text-2xl tracking-wider text-foreground md:text-3xl">
                  {col.name}
                </h3>
                <div className="mt-4 h-[1px] w-0 bg-gradient-to-r from-primary to-silver/30 transition-all duration-700 group-hover:w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
