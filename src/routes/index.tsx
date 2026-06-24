import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import * as Icons from "lucide-react";
import {
  ArrowRight, Phone, MessageCircle, Search, Star, ShieldCheck, Clock, Award,
  Sparkles, MapPin, Mail, CheckCircle2, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import heroImg from "@/assets/hero.jpg";
import { categories, services, heroStats, testimonials, faqs, type Service } from "@/lib/services-data";
import { ServiceCard } from "@/components/site/ServiceCard";
import { ServiceModal } from "@/components/site/ServiceModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mukta Services Grahak E Seva Kendra | 100+ Government & Digital Services" },
      { name: "description", content: "Apply for PAN, Aadhaar, GST, Udyam, Income Certificate, Ladki Bahin Yojana and 100+ services. Trusted Grahak Seva Kendra in Maharashtra." },
      { property: "og:title", content: "Mukta Services — One Stop Solution for Government Services" },
      { property: "og:description", content: "100+ services. Fast processing. Expert guidance. Trusted across Maharashtra." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const [active, setActive] = useState<Service | null>(null);
  const featured = services.slice(0, 8);

  return (
    <>
      <Hero />
      <Highlights />
      <CategoriesGrid />
      <FeaturedServices items={featured} onPick={setActive} />
      <About />
      <Testimonials />
      <Gallery />
      <FAQSection />
      <MapAndContact />
      <ServiceModal service={active} onClose={() => setActive(null)} />
    </>
  );
}

/* ---------- Sections ---------- */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-hero opacity-95" />
        <img src={heroImg} alt="" width={1600} height={1200} className="h-full w-full object-cover opacity-20 mix-blend-overlay" />
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-saffron/40 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-primary-glow/40 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-20 sm:py-28">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center text-white">
          <div>
            <Badge className="mb-5 bg-white/15 text-white border-white/20 backdrop-blur-md">
              <Sparkles className="h-3 w-3" /> Government Approved Service Center
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
              Mukta Services{" "}
              <span className="block text-saffron">Grahak E Seva Kendra</span>
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/85 max-w-xl leading-relaxed">
              One stop solution for Government, Financial & Digital Services. 100+ services delivered with expert guidance — in Marathi, Hindi and English.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-saffron-gradient text-saffron-foreground hover:opacity-90 shadow-warm font-semibold">
                <a href="https://wa.me/919999999999"><Zap className="h-4 w-4" /> Apply Now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary backdrop-blur-md">
                <a href="https://wa.me/919999999999"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-primary backdrop-blur-md">
                <a href="tel:+919999999999"><Phone className="h-4 w-4" /> Call Now</a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-white hover:bg-white/10">
                <Link to="/services">View Services <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-4 border-white/20 bg-white/10">
                  <div className="text-2xl sm:text-3xl font-display font-bold text-saffron">{stat.value}</div>
                  <div className="text-xs sm:text-sm text-white/80 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="glass rounded-3xl p-3 border-white/20 bg-white/10 shadow-elegant">
              <img src={heroImg} alt="Mukta Services office" width={1600} height={1200} className="w-full h-[440px] object-cover rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Highlights() {
  const items = [
    { icon: Award, title: "100+ Services", desc: "Comprehensive service portfolio" },
    { icon: Zap, title: "Fast Processing", desc: "Quickest turnaround in town" },
    { icon: ShieldCheck, title: "Trusted Provider", desc: "8+ years of trust" },
    { icon: CheckCircle2, title: "Govt. Approved", desc: "All authorized services" },
    { icon: Star, title: "Expert Guidance", desc: "Step-by-step assistance" },
  ];
  return (
    <section className="container mx-auto px-4 py-14">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {items.map((i) => (
          <div key={i.title} className="rounded-2xl p-5 bg-card border border-border hover:shadow-elegant hover:-translate-y-1 transition-all">
            <div className="h-10 w-10 rounded-xl bg-hero text-white grid place-items-center mb-3 shadow-elegant">
              <i.icon className="h-5 w-5" />
            </div>
            <div className="font-display font-semibold">{i.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{i.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CategoriesGrid() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Badge variant="secondary" className="mb-3">Service Categories</Badge>
        <h2 className="font-display text-3xl sm:text-4xl font-bold">Explore by Category</h2>
        <p className="text-muted-foreground mt-3">Pick a category to see related services. 100+ services available.</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {categories.map((c) => {
          const Icon = (Icons as any)[c.icon] ?? Icons.FileText;
          const count = services.filter((s) => s.category === c.id).length;
          return (
            <Link
              key={c.id}
              to="/services"
              search={{ category: c.id } as any}
              className="group rounded-2xl p-5 bg-card border border-border hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${c.color} text-white grid place-items-center mb-3 shadow-elegant`}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="font-display font-semibold">{c.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{count} services</div>
              <div className="mt-3 text-xs text-primary font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function FeaturedServices({ items, onPick }: { items: Service[]; onPick: (s: Service) => void }) {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <Badge variant="secondary" className="mb-3">Most Requested</Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">Popular Services</h2>
        </div>
        <Button asChild variant="outline">
          <Link to="/services">View All Services <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((s) => <ServiceCard key={s.id} service={s} onClick={() => onPick(s)} />)}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container mx-auto px-4 py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -inset-6 bg-hero rounded-3xl blur-2xl opacity-20" />
          <img src={heroImg} alt="About Mukta Services" width={1600} height={1200} loading="lazy" className="relative rounded-3xl shadow-elegant w-full h-[420px] object-cover" />
        </div>
        <div>
          <Badge variant="secondary" className="mb-3">About Us</Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-5">
            Maharashtra's <span className="gradient-text">most trusted</span> digital service center
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Mukta Services Grahak E Seva Kendra has been serving citizens of Maharashtra for over 8 years.
            Our mission is to make government and digital services accessible, fast and transparent for everyone — from farmers and homemakers to entrepreneurs and senior citizens.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { t: "Customer-First Approach", d: "Patient guidance in your language" },
              { t: "Transparent Pricing", d: "No hidden charges, ever" },
              { t: "Trained Experts", d: "Updated with latest govt policies" },
              { t: "End-to-End Service", d: "Application to delivery support" },
            ].map((x) => (
              <div key={x.t} className="flex gap-3 p-4 rounded-xl bg-secondary/50 border border-border">
                <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-sm">{x.t}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{x.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Badge variant="secondary" className="mb-3">Testimonials</Badge>
        <h2 className="font-display text-3xl sm:text-4xl font-bold">What our customers say</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-2xl p-6 bg-card border border-border hover:shadow-elegant transition-all">
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-saffron text-saffron" />
              ))}
            </div>
            <p className="text-sm leading-relaxed mb-5">"{t.text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="h-10 w-10 rounded-full bg-hero text-white grid place-items-center font-semibold">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const tiles = [
    "PAN Card", "Aadhaar Services", "GST & Udyam", "Banking",
    "Certificates", "Ladki Bahin", "Insurance", "Pension",
  ];
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Badge variant="secondary" className="mb-3">Our Work</Badge>
        <h2 className="font-display text-3xl sm:text-4xl font-bold">Service Highlights</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {tiles.map((label, i) => (
          <div key={label} className="aspect-square rounded-2xl overflow-hidden relative group">
            <div className={`absolute inset-0 ${i % 2 ? "bg-hero" : "bg-saffron-gradient"}`} />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute inset-0 flex items-end p-4">
              <span className="text-white font-display font-bold text-lg leading-tight">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid lg:grid-cols-[0.7fr_1fr] gap-10">
        <div>
          <Badge variant="secondary" className="mb-3">FAQs</Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">Frequently asked questions</h2>
          <p className="text-muted-foreground">Have a different question? WhatsApp us or call any time during working hours.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`f-${i}`}>
              <AccordionTrigger className="text-left font-display font-semibold">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function MapAndContact() {
  return (
    <section id="contact" className="container mx-auto px-4 py-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <Badge variant="secondary" className="mb-3">Visit Us</Badge>
        <h2 className="font-display text-3xl sm:text-4xl font-bold">Find us on the map</h2>
      </div>
      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6">
        <div className="rounded-3xl overflow-hidden border border-border shadow-elegant aspect-[16/10] lg:aspect-auto">
          <iframe
            title="Mukta Services Location"
            src="https://www.google.com/maps?q=Maharashtra,India&output=embed"
            className="w-full h-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="grid gap-3">
          {[
            { icon: Phone, label: "Phone", val: "+91 99999 99999", href: "tel:+919999999999" },
            { icon: MessageCircle, label: "WhatsApp", val: "Chat with us instantly", href: "https://wa.me/919999999999" },
            { icon: Mail, label: "Email", val: "info@muktaservices.in", href: "mailto:info@muktaservices.in" },
            { icon: MapPin, label: "Address", val: "Main Road, Maharashtra, India" },
            { icon: Clock, label: "Working Hours", val: "Mon–Sat: 9:00 AM – 9:00 PM" },
          ].map((c) => (
            <a key={c.label} href={c.href ?? "#"} className="flex gap-4 p-5 rounded-2xl bg-card border border-border hover:shadow-elegant hover:-translate-y-0.5 transition-all">
              <div className="h-11 w-11 rounded-xl bg-hero text-white grid place-items-center shrink-0">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">{c.label}</div>
                <div className="font-semibold truncate">{c.val}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
