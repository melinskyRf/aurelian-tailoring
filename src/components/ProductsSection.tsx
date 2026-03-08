import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";

gsap.registerPlugin(ScrollTrigger);

const products = [
  { name: "The Sovereign", price: "$2,890", image: product1 },
  { name: "The Monarch", price: "$3,450", image: product2 },
  { name: "The Riviera", price: "$2,650", image: product3 },
  { name: "The Imperial", price: "$3,980", image: product4 },
];

const ProductsSection = () => {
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
          { opacity: 0, y: 60 },
          {
            opacity: 1, y: 0, duration: 0.8, delay: i * 0.1,
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 md:py-48 bg-charcoal-dark">
      <div className="container mx-auto px-6">
        <div ref={headingRef} className="mb-20 text-center opacity-0">
          <p className="font-sans-luxury text-xs font-medium uppercase tracking-[0.4em] text-primary mb-4">
            Featured Pieces
          </p>
          <div className="luxury-divider mx-auto mb-8" />
          <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl">
            Signature <span className="italic text-gold-gradient">Collection</span>
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <div
              key={product.name}
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              className="group cursor-pointer opacity-0"
            >
              <div className="relative aspect-[3/4] overflow-hidden mb-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/0 transition-all duration-500 group-hover:bg-background/20" />
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-6 transition-transform duration-500 group-hover:translate-y-0">
                  <button className="w-full border border-primary/50 bg-background/80 backdrop-blur-sm py-3 font-sans-luxury text-[10px] uppercase tracking-[0.3em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground">
                    View Suit
                  </button>
                </div>
              </div>
              <h3 className="font-display text-xl tracking-wide text-foreground">{product.name}</h3>
              <p className="mt-1 font-sans-luxury text-sm font-light tracking-wider text-primary">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
