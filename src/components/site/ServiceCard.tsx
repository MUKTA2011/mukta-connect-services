import * as Icons from "lucide-react";
import type { Service } from "@/lib/services-data";
import { ArrowUpRight, Clock } from "lucide-react";

export function ServiceCard({ service, onClick }: { service: Service; onClick: () => void }) {
  const Icon = (Icons as any)[service.icon] ?? Icons.FileText;
  return (
    <button
      onClick={onClick}
      className="group text-left relative rounded-2xl p-5 bg-card border border-border hover:border-primary/40 hover:shadow-elegant transition-all hover:-translate-y-1 overflow-hidden"
    >
      <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-hero opacity-0 group-hover:opacity-10 blur-2xl transition-opacity" />
      <div className="flex items-start justify-between mb-3">
        <div className="h-11 w-11 rounded-xl bg-hero text-white grid place-items-center shadow-elegant">
          <Icon className="h-5 w-5" />
        </div>
        <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all" />
      </div>
      <h3 className="font-display font-semibold leading-tight mb-1.5">{service.name}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{service.description}</p>
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Clock className="h-3.5 w-3.5" /> {service.processingTime}
      </div>
    </button>
  );
}
