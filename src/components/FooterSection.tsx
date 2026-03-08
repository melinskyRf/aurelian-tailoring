import { Instagram, Facebook, Twitter } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="border-t border-border bg-charcoal-dark py-20">
      <div className="container mx-auto px-6">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <h3 className="font-display text-2xl tracking-[0.15em] text-foreground mb-6">
              MAISON <span className="text-gold-gradient">NOIR</span>
            </h3>
            <p className="font-body text-sm leading-relaxed text-muted-foreground">
              Crafting exceptional suits for the modern gentleman since 1987.
            </p>
          </div>

          <div>
            <h4 className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.3em] text-primary mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {["Business", "Wedding", "Classic", "Modern"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-sm text-muted-foreground transition-colors hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.3em] text-primary mb-6">
              Contact
            </h4>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li>Fifth Avenue, New York</li>
              <li>+1 (212) 555-0187</li>
              <li>atelier@maisonnoir.com</li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.3em] text-primary mb-6">
              Newsletter
            </h4>
            <p className="font-body text-sm text-muted-foreground mb-4">
              Exclusive updates and private collections.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 border border-border bg-background px-4 py-3 font-sans-luxury text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
              <button className="bg-primary px-6 py-3 font-sans-luxury text-[10px] uppercase tracking-wider text-primary-foreground transition-colors hover:bg-gold-light">
                Join
              </button>
            </div>

            <div className="mt-8 flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-all hover:border-primary hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-8 text-center">
          <p className="font-sans-luxury text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2026 Maison Noir. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
