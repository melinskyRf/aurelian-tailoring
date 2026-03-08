import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "", service: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || name.length > 100) errs.name = "Please enter a valid name (max 100 chars)";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email";
    if (!message || message.length > 1000) errs.message = "Please enter a message (max 1000 chars)";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
      );
      gsap.fromTo(formRef.current,
        { opacity: 0, x: -60 },
        { opacity: 1, x: 0, duration: 1, scrollTrigger: { trigger: formRef.current, start: "top 75%" } }
      );
      gsap.fromTo(infoRef.current,
        { opacity: 0, x: 60 },
        { opacity: 1, x: 0, duration: 1, scrollTrigger: { trigger: infoRef.current, start: "top 75%" } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const inputClass = "w-full rounded-xl border border-border bg-background/50 px-5 py-4 font-sans-luxury text-[11px] tracking-wider text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all duration-300";

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 md:py-48 bg-charcoal-dark">
      <div className="container mx-auto px-6">
        <div ref={headingRef} className="mb-20 text-center opacity-0">
          <p className="font-sans-luxury text-[10px] font-semibold uppercase tracking-[0.5em] text-primary mb-4">
            Get in Touch
          </p>
          <div className="luxury-divider-wide mx-auto mb-8" />
          <h2 className="font-display text-4xl font-light tracking-wide text-foreground md:text-6xl">
            Book Your <span className="italic text-brand-gradient">Appointment</span>
          </h2>
          <p className="mt-6 font-body text-lg text-muted-foreground max-w-lg mx-auto">
            Visit the Aurelian atelier for a private consultation with our master tailors.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Form */}
          <div ref={formRef} className="lg:col-span-3 opacity-0">
            <div className="glass-card rounded-3xl p-8 md:p-12 shadow-soft">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Send className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl text-foreground mb-3">Message Sent</h3>
                  <p className="font-body text-lg text-muted-foreground max-w-sm">
                    Thank you for reaching out. Our team will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", phone: "", message: "", service: "" }); }}
                    className="mt-8 rounded-full border border-primary/30 px-8 py-3 font-sans-luxury text-[10px] uppercase tracking-[0.3em] text-primary transition-all duration-300 hover:bg-primary/10"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-silver-dark">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={inputClass}
                      />
                      {errors.name && <p className="mt-1.5 font-sans-luxury text-[9px] text-destructive">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="mb-2 block font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-silver-dark">
                        Email *
                      </label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={inputClass}
                      />
                      {errors.email && <p className="mt-1.5 font-sans-luxury text-[9px] text-destructive">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-silver-dark">
                        Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (212) 555-0100"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="mb-2 block font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-silver-dark">
                        Service
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className={inputClass + " appearance-none cursor-pointer"}
                      >
                        <option value="">Select a service</option>
                        <option value="bespoke">Bespoke Suit</option>
                        <option value="wedding">Wedding Collection</option>
                        <option value="business">Business Attire</option>
                        <option value="alteration">Alterations</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-silver-dark">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your vision..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={inputClass + " resize-none"}
                    />
                    {errors.message && <p className="mt-1.5 font-sans-luxury text-[9px] text-destructive">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="group w-full rounded-full bg-primary py-4 font-sans-luxury text-[10px] font-medium uppercase tracking-[0.35em] text-primary-foreground shadow-soft transition-all duration-500 hover:shadow-hover hover:bg-wine-light"
                  >
                    <span className="inline-flex items-center gap-2">
                      Send Message
                      <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Info + Map */}
          <div ref={infoRef} className="lg:col-span-2 space-y-6 opacity-0">
            {/* Map */}
            <div className="overflow-hidden rounded-3xl shadow-soft h-64 lg:h-72">
              <iframe
                title="Aurelian Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841902854676!2d-73.97185868459363!3d40.76441397932705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258fecf664df5%3A0x33d224a0cd5acc43!2s745%205th%20Ave%2C%20New%20York%2C%20NY%2010151!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                className="h-full w-full border-0 grayscale contrast-125 opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Contact Info Cards */}
            <div className="glass-card rounded-3xl p-8 shadow-soft space-y-6">
              {[
                { icon: MapPin, label: "Address", value: "745 Fifth Avenue, New York, NY 10151" },
                { icon: Phone, label: "Phone", value: "+1 (212) 555-0187" },
                { icon: Mail, label: "Email", value: "atelier@aurelian.com" },
                { icon: Clock, label: "Hours", value: "Mon – Sat: 10AM – 7PM" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary/20">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-sans-luxury text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="font-body text-sm text-secondary-foreground">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
