import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="border-t border-border/50 bg-charcoal-dark">
      {/* Main footer */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-xl tracking-[0.2em] text-foreground mb-4">
              MAISON <span className="text-brand-gradient font-medium">NOIR</span>
            </h3>
            <p className="font-body text-sm leading-relaxed text-muted-foreground max-w-xs">
              Crafting exceptional suits for the modern gentleman since 1987. Where tradition meets contemporary elegance.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border/50 text-muted-foreground transition-all duration-300 hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans-luxury text-[9px] font-semibold uppercase tracking-[0.4em] text-silver-dark mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {["Business", "Wedding", "Classic", "Modern", "Bespoke"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-body text-sm text-muted-foreground transition-colors duration-300 hover:text-primary">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans-luxury text-[9px] font-semibold uppercase tracking-[0.4em] text-silver-dark mb-6">
              Visit Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-3.5 w-3.5 text-primary mt-1 shrink-0" />
                <span className="font-body text-sm text-muted-foreground">745 Fifth Avenue<br />New York, NY 10151</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="font-body text-sm text-muted-foreground">+1 (212) 555-0187</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="font-body text-sm text-muted-foreground">atelier@maisonnoir.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-sans-luxury text-[9px] font-semibold uppercase tracking-[0.4em] text-silver-dark mb-6">
              Newsletter
            </h4>
            <p className="font-body text-sm text-muted-foreground mb-5">
              Exclusive updates, private collections & event invitations.
            </p>
            <div className="flex rounded-full overflow-hidden border border-border">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-background/50 px-5 py-3 font-sans-luxury text-[10px] tracking-wider text-foreground placeholder:text-muted-foreground focus:outline-none transition-colors border-none"
              />
              <button className="bg-primary px-5 py-3 font-sans-luxury text-[9px] uppercase tracking-wider text-primary-foreground transition-all duration-300 hover:bg-wine-light">
                Join
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
            © 2026 Maison Noir. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="font-sans-luxury text-[9px] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-silver">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
