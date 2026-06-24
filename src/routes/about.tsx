import { createFileRoute } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Award, Users, Heart, Target, Sparkles, CheckCircle2 } from "lucide-react";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Mukta Services Grahak E Seva Kendra" },
      { name: "description", content: "8+ years of trusted government and digital services in Maharashtra. Learn about our mission, values and team." },
      { property: "og:title", content: "About Mukta Services" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-hero text-white">
        <div className="container mx-auto px-4 py-16 sm:py-20">
          <Badge className="mb-4 bg-white/15 text-white border-white/20">About Us</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-4 max-w-3xl">
            Empowering Maharashtra with <span className="text-saffron">accessible digital services</span>
          </h1>
          <p className="text-white/85 max-w-2xl text-lg">
            From PAN cards to pension, GST to Ladki Bahin Yojana — we make government services simple, fast and transparent.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <img src={heroImg} alt="Mukta Services team" width={1600} height={1200} loading="lazy" className="rounded-3xl shadow-elegant w-full h-[420px] object-cover" />
        <div>
          <h2 className="font-display text-3xl font-bold mb-4">Who we are</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Mukta Services Grahak E Seva Kendra is a government-approved digital service center serving citizens of Maharashtra for over 8 years.
            We've helped 10,000+ customers complete applications for PAN, Aadhaar, GST, certificates, insurance, banking and dozens of government schemes.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Our team is fluent in Marathi, Hindi and English, ensuring every customer — whether a farmer, homemaker, student or business owner — receives clear, patient guidance.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { icon: Target, title: "Our Mission", desc: "Make every government and digital service accessible, transparent and lightning-fast for every citizen." },
            { icon: Heart, title: "Our Values", desc: "Honesty, patience and respect for every customer — irrespective of age, language or background." },
            { icon: Award, title: "Our Experience", desc: "8+ years, 10,000+ happy customers, 100+ services, deep expertise across Maharashtra schemes." },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl p-6 bg-card border border-border hover:shadow-elegant transition-all">
              <div className="h-12 w-12 rounded-xl bg-hero text-white grid place-items-center mb-4 shadow-elegant">
                <v.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{v.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="rounded-3xl bg-hero text-white p-8 sm:p-12 shadow-elegant overflow-hidden relative">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-saffron/30 blur-3xl" />
          <Badge className="mb-4 bg-white/15 text-white border-white/20">Why Choose Us</Badge>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-8 max-w-2xl">Why thousands of customers trust Mukta Services</h2>
          <div className="grid sm:grid-cols-2 gap-4 relative">
            {[
              "Government-approved authorized service center",
              "Transparent upfront pricing — no hidden charges",
              "Service in Marathi, Hindi and English",
              "WhatsApp status updates for every application",
              "Trained staff updated with latest govt policies",
              "Quick turnaround — most services in 7-15 days",
              "Walk-in friendly with comfortable waiting area",
              "End-to-end support, from form to delivery",
            ].map((t) => (
              <div key={t} className="flex gap-3 items-start">
                <CheckCircle2 className="h-5 w-5 text-saffron shrink-0 mt-0.5" />
                <span className="text-white/90">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
