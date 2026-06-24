import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Mukta Services Grahak E Seva Kendra" },
      { name: "description", content: "Get in touch with Mukta Services. Call, WhatsApp or send an enquiry. Open Mon–Sat 9 AM – 9 PM in Maharashtra." },
      { property: "og:title", content: "Contact Mukta Services" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile"),
  email: z.string().trim().email("Enter a valid email").max(255).optional().or(z.literal("")),
  service: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(1000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    const text = `New Enquiry%0AName: ${encodeURIComponent(parsed.data.name)}%0APhone: ${parsed.data.phone}%0AEmail: ${encodeURIComponent(parsed.data.email || "-")}%0AService: ${encodeURIComponent(parsed.data.service || "-")}%0AMessage: ${encodeURIComponent(parsed.data.message)}`;
    window.open(`https://wa.me/919999999999?text=${text}`, "_blank");
    setSubmitted(true);
    toast.success("Enquiry sent! We'll get back to you shortly.");
  };

  return (
    <>
      <section className="bg-hero text-white">
        <div className="container mx-auto px-4 py-16 sm:py-20">
          <Badge className="mb-4 bg-white/15 text-white border-white/20">Get in Touch</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">Let's talk about your <span className="text-saffron">service needs</span></h1>
          <p className="text-white/85 max-w-2xl text-lg">Call, WhatsApp, or send an enquiry below — we respond within working hours.</p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <div className="space-y-3">
          {[
            { icon: Phone, label: "Phone", val: "+91 99999 99999", href: "tel:+919999999999" },
            { icon: MessageCircle, label: "WhatsApp", val: "+91 99999 99999", href: "https://wa.me/919999999999" },
            { icon: Mail, label: "Email", val: "info@muktaservices.in", href: "mailto:info@muktaservices.in" },
            { icon: MapPin, label: "Address", val: "Main Road, Maharashtra, India" },
            { icon: Clock, label: "Working Hours", val: "Mon–Sat: 9:00 AM – 9:00 PM" },
          ].map((c) => (
            <a key={c.label} href={c.href ?? "#"} className="flex gap-4 p-5 rounded-2xl bg-card border border-border hover:shadow-elegant hover:-translate-y-0.5 transition-all">
              <div className="h-12 w-12 rounded-xl bg-hero text-white grid place-items-center shrink-0">
                <c.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground">{c.label}</div>
                <div className="font-semibold">{c.val}</div>
              </div>
            </a>
          ))}
          <div className="rounded-2xl overflow-hidden border border-border shadow-elegant aspect-video">
            <iframe title="Map" src="https://www.google.com/maps?q=Maharashtra,India&output=embed" loading="lazy" className="w-full h-full" />
          </div>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl p-6 sm:p-8 bg-card border border-border shadow-elegant">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle2 className="h-16 w-16 mx-auto text-success mb-4" />
              <h3 className="font-display font-bold text-xl mb-2">Thank you!</h3>
              <p className="text-muted-foreground mb-6">Your enquiry was sent via WhatsApp. We'll respond shortly.</p>
              <Button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", service: "", message: "" }); }} variant="outline">Send another</Button>
            </div>
          ) : (
            <>
              <h2 className="font-display text-2xl font-bold mb-1">Service Enquiry</h2>
              <p className="text-sm text-muted-foreground mb-6">Fill the form below — we'll get back via WhatsApp.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Your Name" error={errors.name}>
                  <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Rohit Patil" />
                </Field>
                <Field label="Mobile Number" error={errors.phone}>
                  <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="9876543210" inputMode="numeric" maxLength={10} />
                </Field>
                <Field label="Email (Optional)" error={errors.email}>
                  <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                </Field>
                <Field label="Service Required" error={errors.service}>
                  <Input value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} placeholder="e.g. PAN Card, GST" />
                </Field>
              </div>
              <div className="mt-4">
                <Field label="Message" error={errors.message}>
                  <Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={5} placeholder="Tell us about your requirement..." />
                </Field>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 mt-6">
                <Button type="submit" className="flex-1 bg-hero text-white"><Send className="h-4 w-4" /> Send Enquiry</Button>
                <Button asChild type="button" variant="outline" className="flex-1 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white">
                  <a href="https://wa.me/919999999999"><MessageCircle className="h-4 w-4" /> WhatsApp Directly</a>
                </Button>
              </div>
            </>
          )}
        </form>
      </section>
    </>
  );
}

function Field({ label, children, error }: { label: string; children: React.ReactNode; error?: string }) {
  return (
    <div>
      <Label className="mb-1.5 block text-sm">{label}</Label>
      {children}
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
