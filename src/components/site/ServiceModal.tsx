import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/lib/services-data";
import { Clock, FileCheck2, IndianRupee, CheckCircle2, AlertCircle, MessageCircle, Send } from "lucide-react";

const WHATSAPP = "919999999999";

export function ServiceModal({ service, onClose }: { service: Service | null; onClose: () => void }) {
  if (!service) return null;
  const waLink = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    `Hello, I want to apply for: ${service.name}`
  )}`;

  return (
    <Dialog open={!!service} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <Badge variant="secondary" className="w-fit mb-2 capitalize">{service.category}</Badge>
          <DialogTitle className="text-2xl font-display">{service.name}</DialogTitle>
          <DialogDescription className="text-base">{service.description}</DialogDescription>
        </DialogHeader>

        <div className="grid sm:grid-cols-2 gap-3 mt-2">
          <InfoCard icon={<Clock className="h-4 w-4" />} label="Processing Time" value={service.processingTime} />
          {service.govFees && <InfoCard icon={<IndianRupee className="h-4 w-4" />} label="Government Fees" value={service.govFees} />}
          {service.eligibility && <InfoCard icon={<CheckCircle2 className="h-4 w-4" />} label="Eligibility" value={service.eligibility} />}
          <InfoCard icon={<IndianRupee className="h-4 w-4" />} label="Service Charges" value={service.serviceCharges || "Contact for quote"} />
        </div>

        <div className="mt-4">
          <h4 className="font-display font-semibold flex items-center gap-2 mb-3">
            <FileCheck2 className="h-4 w-4 text-primary" /> Required Documents
          </h4>
          <ul className="grid sm:grid-cols-2 gap-2">
            {service.documents.map((doc) => (
              <li key={doc} className="flex items-start gap-2 text-sm p-2.5 rounded-lg bg-secondary/60">
                <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        {service.notes && (
          <div className="mt-4 p-4 rounded-xl bg-accent/40 border border-accent flex gap-3">
            <AlertCircle className="h-5 w-5 text-saffron shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-sm mb-1">Important Notes</div>
              <p className="text-sm text-muted-foreground">{service.notes}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2 mt-5">
          <Button asChild className="flex-1 bg-hero text-white hover:opacity-90">
            <a href={waLink} target="_blank" rel="noopener">
              <Send className="h-4 w-4" /> Apply Now
            </a>
          </Button>
          <Button asChild variant="outline" className="flex-1 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white">
            <a href={waLink} target="_blank" rel="noopener">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="p-3 rounded-xl border border-border bg-card">
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
        {icon} {label}
      </div>
      <div className="font-semibold text-sm">{value}</div>
    </div>
  );
}
