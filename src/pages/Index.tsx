import { Phone, Calendar, Shield, Clock, Award, DollarSign, ThermometerSun, Wrench, Fan, Flame, AlertTriangle, CheckCircle, MapPin, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@/assets/hvac-hero.jpg";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const HeroSection = () => (
  <section className="relative min-h-[90vh] flex items-center overflow-hidden">
    <div className="absolute inset-0">
      <img src={heroImage} alt="Professional HVAC technician" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/40" />
    </div>
    <div className="container relative z-10 py-20">
      <motion.div
        initial="hidden"
        animate="visible"
        className="max-w-2xl space-y-6"
      >
        <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-2 text-sm font-medium text-accent-foreground backdrop-blur-sm border border-accent/30">
          <Shield className="h-4 w-4" />
          Licensed & Insured — Serving [City] Since [Year]
        </motion.div>
        <motion.h1 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight">
          Honest HVAC Service You Can Count On
        </motion.h1>
        <motion.p variants={fadeUp} custom={2} className="text-lg sm:text-xl text-primary-foreground/85 max-w-xl">
          When your AC quits or your furnace stops working, you need someone who shows up on time, explains the problem, and fixes it right. That's what we do.
        </motion.p>
        <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4 pt-2">
          <Button variant="cta" size="lg" className="text-base px-8 py-6">
            <Phone className="h-5 w-5 mr-2" />
            Call [Phone Number]
          </Button>
          <Button variant="heroOutline" size="lg" className="text-base px-8 py-6 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <Calendar className="h-5 w-5 mr-2" />
            Get a Free Estimate
          </Button>
        </motion.div>
        <motion.div variants={fadeUp} custom={4} className="flex flex-wrap gap-6 pt-4 text-sm text-primary-foreground/70">
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Same-Day Service</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> Upfront Pricing</span>
          <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent" /> 100% Satisfaction Guarantee</span>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const services = [
  { icon: Fan, title: "AC Repair & Maintenance", desc: "Cool air restored fast — no guessing, no unnecessary upsells." },
  { icon: Flame, title: "Furnace Repair & Maintenance", desc: "Stay warm and safe all winter with reliable heating service." },
  { icon: ThermometerSun, title: "New System Installation", desc: "Right-sized equipment installed properly so it lasts for years." },
  { icon: AlertTriangle, title: "Emergency HVAC Service", desc: "Breakdowns don't wait. Neither do we. Available when you need us." },
  { icon: Wrench, title: "Duct Repair & Sealing", desc: "Stop wasting energy and money on leaky ductwork." },
  { icon: Shield, title: "Maintenance Plans", desc: "Prevent problems before they start with scheduled tune-ups." },
];

const ServicesSection = () => (
  <section className="py-20 bg-background" id="services">
    <div className="container">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
        <motion.p variants={fadeUp} custom={0} className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">What We Do</motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-foreground mb-4">HVAC Services That Keep Your Home Comfortable</motion.h2>
        <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-lg">
          We handle everything from quick repairs to full system replacements. Every job gets the same attention to detail — because your comfort matters.
        </motion.p>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            custom={i}
            className="group bg-card rounded-lg border p-6 hover:shadow-lg hover:border-accent/30 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
              <s.icon className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const testimonials = [
  { name: "[Customer Name]", location: "[City], [State]", text: "They showed up within two hours of my call. The technician explained exactly what was wrong, fixed it quickly, and didn't try to sell me anything I didn't need. I'll call them every time.", rating: 5 },
  { name: "[Customer Name]", location: "[City], [State]", text: "We needed a whole new AC system. They gave us three options at different price points and helped us choose what made sense for our home and budget. Professional from start to finish.", rating: 5 },
  { name: "[Customer Name]", location: "[City], [State]", text: "Our furnace went out on the coldest night of the year. They came out that same evening and got us warm again. Can't recommend them enough.", rating: 5 },
];

const TrustSection = () => (
  <section className="py-20 bg-secondary/50">
    <div className="container">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
        <motion.p variants={fadeUp} custom={0} className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Why Homeowners Trust Us</motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Real Results from Real Customers</motion.h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {testimonials.map((t, i) => (
          <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="bg-card rounded-lg border p-6">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, j) => <Star key={j} className="h-4 w-4 fill-accent text-accent" />)}
            </div>
            <p className="text-foreground mb-4 italic">"{t.text}"</p>
            <p className="font-semibold text-foreground">{t.name}</p>
            <p className="text-sm text-muted-foreground">{t.location}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Award, label: "Licensed & Certified", desc: "EPA certified, fully licensed in [State]" },
          { icon: Clock, label: "[XX]+ Years in Business", desc: "Serving [City] families since [Year]" },
          { icon: Shield, label: "Insured & Bonded", desc: "Full coverage for your protection" },
          { icon: DollarSign, label: "Financing Available", desc: "Affordable monthly payments on new systems" },
        ].map((item, i) => (
          <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="text-center p-6">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <item.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-bold text-foreground mb-1">{item.label}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const ProcessSection = () => (
  <section className="py-20 bg-background">
    <div className="container">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
        <motion.p variants={fadeUp} custom={0} className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">How It Works</motion.p>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-foreground">Getting Started Is Simple</motion.h2>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {[
          { step: "1", title: "Call or Request a Quote", desc: "Reach out by phone or fill out the form below. We'll ask a few questions about your situation so we can come prepared." },
          { step: "2", title: "We Diagnose the Problem", desc: "A trained technician arrives at your home, inspects your system, and explains exactly what's going on — in plain language." },
          { step: "3", title: "We Fix It Right", desc: "Once you approve the work, we get it done. No surprise charges. No cutting corners. Just reliable HVAC service." },
        ].map((item, i) => (
          <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i} className="text-center relative">
            <div className="w-16 h-16 rounded-full bg-accent text-accent-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-extrabold shadow-lg shadow-accent/25">
              {item.step}
            </div>
            {i < 2 && <ArrowRight className="hidden md:block absolute top-8 -right-4 h-6 w-6 text-muted-foreground/40" />}
            <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
            <p className="text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const CostSection = () => (
  <section className="py-20 bg-primary text-primary-foreground">
    <div className="container">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center max-w-2xl mx-auto mb-14">
        <motion.h2 variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-bold text-primary-foreground">Don't Wait Until a Small Problem Becomes a Big One</motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-primary-foreground/80 text-lg mt-4">Putting off HVAC service costs more in the long run — in comfort, safety, and money.</motion.p>
      </motion.div>
      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 border border-primary-foreground/20">
          <h3 className="text-xl font-bold text-primary-foreground mb-4 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-accent" /> What Happens If You Wait
          </h3>
          <ul className="space-y-3">
            {[
              "Small repairs turn into expensive replacements",
              "Energy bills climb higher every month",
              "Your system breaks down at the worst possible time",
              "Poor air quality affects your family's health",
              "Manufacturer warranties may expire",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-primary-foreground/85">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1} className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-8 border border-primary-foreground/20">
          <h3 className="text-xl font-bold text-primary-foreground mb-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-trust" /> What Happens When You Act Now
          </h3>
          <ul className="space-y-3">
            {[
              "Catch problems early — before they get expensive",
              "Lower energy bills with an efficient system",
              "Stay comfortable year-round, no surprises",
              "Breathe cleaner, healthier indoor air",
              "Extend the life of your HVAC equipment",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-primary-foreground/85">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-trust flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

const ServiceAreaSection = () => (
  <section className="py-20 bg-secondary/50">
    <div className="container text-center max-w-3xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.div variants={fadeUp} custom={0} className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <MapPin className="h-8 w-8 text-primary" />
        </motion.div>
        <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Proudly Serving [City] and Surrounding Areas</motion.h2>
        <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-lg mb-4">
          [Company Name] has been the trusted HVAC contractor for homeowners in [City] and the surrounding communities for over [XX] years. We know the local climate, the common issues homes face in this area, and we're just a short drive away when you need us.
        </motion.p>
        <motion.p variants={fadeUp} custom={3} className="text-muted-foreground text-lg">
          Our service area includes [City], [Neighboring City 1], [Neighboring City 2], [Neighboring City 3], and surrounding areas within [XX] miles. Not sure if we cover your area? Give us a call — we're happy to help.
        </motion.p>
      </motion.div>
    </div>
  </section>
);

const QuoteFormSection = () => {
  const [formData, setFormData] = useState({
    name: "", phone: "", email: "", address: "", service: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! In your WordPress site, connect this to your preferred form handler.");
  };

  return (
    <section className="py-20 bg-background" id="quote">
      <div className="container max-w-2xl">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-10">
          <motion.p variants={fadeUp} custom={0} className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Request a Quote</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Get Your Free Estimate Today</motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground text-lg">Fill out the form below and we'll get back to you within one business day. For urgent issues, call us directly at <strong className="text-foreground">[Phone Number]</strong>.</motion.p>
        </motion.div>
        <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} onSubmit={handleSubmit} className="bg-card rounded-lg border p-8 shadow-sm space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Name *</label>
              <input type="text" required value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} className="w-full rounded-md border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Your full name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Phone *</label>
              <input type="tel" required value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} className="w-full rounded-md border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent" placeholder="(555) 123-4567" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
              <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} className="w-full rounded-md border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent" placeholder="you@email.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Type of Service *</label>
              <select required value={formData.service} onChange={e => setFormData(p => ({ ...p, service: e.target.value }))} className="w-full rounded-md border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent">
                <option value="">Select a service</option>
                <option value="ac-repair">AC Repair</option>
                <option value="furnace-repair">Furnace Repair</option>
                <option value="installation">New System Installation</option>
                <option value="emergency">Emergency Service</option>
                <option value="maintenance">Maintenance / Tune-Up</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Address</label>
            <input type="text" value={formData.address} onChange={e => setFormData(p => ({ ...p, address: e.target.value }))} className="w-full rounded-md border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent" placeholder="Your street address" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
            <textarea rows={4} value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} className="w-full rounded-md border bg-background px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-accent resize-none" placeholder="Tell us what's going on with your system..." />
          </div>
          <Button type="submit" variant="cta" size="lg" className="w-full text-base py-6">
            Request My Free Estimate
          </Button>
        </motion.form>
      </div>
    </section>
  );
};

const FinalCTASection = () => (
  <section className="py-20 bg-primary">
    <div className="container text-center max-w-3xl mx-auto">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 variants={fadeUp} custom={0} className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">Your Comfort Shouldn't Wait</motion.h2>
        <motion.p variants={fadeUp} custom={1} className="text-primary-foreground/80 text-lg mb-8">
          Whether it's a quick repair or a full system replacement, [Company Name] is here to help. Call us now or request your free estimate — no pressure, no obligations.
        </motion.p>
        <motion.div variants={fadeUp} custom={2} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="cta" size="lg" className="text-base px-8 py-6">
            <Phone className="h-5 w-5 mr-2" />
            Call [Phone Number]
          </Button>
          <Button size="lg" className="text-base px-8 py-6 bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/30 hover:bg-primary-foreground/20 font-semibold">
            <Calendar className="h-5 w-5 mr-2" />
            Get a Free Estimate
          </Button>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Header = () => (
  <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-md">
    <div className="container flex items-center justify-between h-16">
      <div className="font-heading font-extrabold text-xl text-foreground">[Company Name]</div>
      <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
        <a href="#services" className="hover:text-foreground transition-colors">Services</a>
        <a href="#quote" className="hover:text-foreground transition-colors">Free Estimate</a>
      </nav>
      <Button variant="cta" size="sm">
        <Phone className="h-4 w-4 mr-1" />
        [Phone Number]
      </Button>
    </div>
  </header>
);

const Footer = () => (
  <footer className="py-10 bg-foreground text-background/70">
    <div className="container text-center space-y-3">
      <p className="font-heading font-bold text-lg text-background">[Company Name]</p>
      <p className="text-sm">Licensed & Insured | Serving [City] and Surrounding Areas</p>
      <p className="text-sm">[Address] · [Phone Number] · [Email]</p>
      <p className="text-xs text-background/40">© {new Date().getFullYear()} [Company Name]. All rights reserved.</p>
    </div>
  </footer>
);

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <HeroSection />
    <ServicesSection />
    <TrustSection />
    <ProcessSection />
    <CostSection />
    <ServiceAreaSection />
    <QuoteFormSection />
    <FinalCTASection />
    <Footer />
  </div>
);

export default Index;
