import { Link } from "@tanstack/react-router";
import { Sparkles, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-10 w-10 rounded-xl bg-hero grid place-items-center text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display font-bold">Mukta Services</div>
                <div className="text-xs text-muted-foreground">Grahak E Seva Kendra</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              One stop solution for 100+ government, financial and digital services across Maharashtra.
            </p>
            <div className="flex gap-2 mt-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="h-9 w-9 grid place-items-center rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition-colors border border-border">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li><Link to="/services" className="hover:text-primary">All Services</Link></li>
              <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Popular Services</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>PAN Card Services</li>
              <li>Aadhaar Updates</li>
              <li>GST & Udyam</li>
              <li>Income & Caste Certificates</li>
              <li>Ladki Bahin Yojana</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2.5"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> +91 99999 99999</li>
              <li className="flex gap-2.5"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> info@muktaservices.in</li>
              <li className="flex gap-2.5"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> Mukta Services, Main Road, Maharashtra</li>
              <li className="flex gap-2.5"><Clock className="h-4 w-4 shrink-0 mt-0.5 text-primary" /> Mon–Sat: 9:00 AM – 9:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Mukta Services Grahak E Seva Kendra. All rights reserved.</p>
          <p>Government Approved Services • Trusted Across Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
