import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import * as Icons from "lucide-react";
import { Search, X } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, services, type Service } from "@/lib/services-data";
import { ServiceCard } from "@/components/site/ServiceCard";
import { ServiceModal } from "@/components/site/ServiceModal";

const searchSchema = z.object({
  category: z.string().optional(),
  q: z.string().optional(),
});

export const Route = createFileRoute("/services")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "All Services — Mukta Services Grahak E Seva Kendra" },
      { name: "description", content: "Browse 100+ government and digital services including PAN, Aadhaar, GST, Udyam, Certificates, Banking, Insurance and more." },
      { property: "og:title", content: "All Services — Mukta Services" },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { category: catParam, q: qParam } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [q, setQ] = useState(qParam ?? "");
  const [cat, setCat] = useState<string | undefined>(catParam);
  const [active, setActive] = useState<Service | null>(null);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return services.filter((s) => {
      if (cat && s.category !== cat) return false;
      if (!needle) return true;
      return (
        s.name.toLowerCase().includes(needle) ||
        s.description.toLowerCase().includes(needle) ||
        s.documents.some((d) => d.toLowerCase().includes(needle))
      );
    });
  }, [q, cat]);

  const setCategory = (c?: string) => {
    setCat(c);
    navigate({ search: { category: c, q: q || undefined } as any, replace: true });
  };

  return (
    <>
      <section className="bg-hero text-white">
        <div className="container mx-auto px-4 py-14 sm:py-20">
          <Badge className="mb-4 bg-white/15 text-white border-white/20">Services Catalog</Badge>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mb-3">
            100+ services, <span className="text-saffron">one trusted center</span>
          </h1>
          <p className="text-white/85 max-w-2xl text-lg">
            Search any service, filter by category, or browse the full catalog. Click any card for documents, fees and processing time.
          </p>

          <div className="mt-7 relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services, documents, schemes..."
              className="pl-12 pr-12 h-14 text-base bg-white text-foreground border-0 shadow-elegant"
            />
            {q && (
              <button onClick={() => setQ("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="flex flex-wrap gap-2 mb-8">
          <CatChip active={!cat} onClick={() => setCategory(undefined)} label="All" count={services.length} />
          {categories.map((c) => {
            const Icon = (Icons as any)[c.icon] ?? Icons.FileText;
            const count = services.filter((s) => s.category === c.id).length;
            return (
              <CatChip
                key={c.id}
                active={cat === c.id}
                onClick={() => setCategory(c.id)}
                label={c.name}
                count={count}
                icon={<Icon className="h-3.5 w-3.5" />}
              />
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">No services match your search.</p>
            <Button onClick={() => { setQ(""); setCategory(undefined); }} variant="outline">Clear filters</Button>
          </div>
        ) : (
          <>
            <p className="text-sm text-muted-foreground mb-4">Showing {filtered.length} services</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((s) => <ServiceCard key={s.id} service={s} onClick={() => setActive(s)} />)}
            </div>
          </>
        )}
      </section>

      <ServiceModal service={active} onClose={() => setActive(null)} />
    </>
  );
}

function CatChip({ active, onClick, label, count, icon }: { active: boolean; onClick: () => void; label: string; count: number; icon?: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
        active ? "bg-hero text-white border-transparent shadow-elegant" : "bg-card border-border hover:border-primary/40"
      }`}
    >
      {icon} {label}
      <span className={`text-xs ${active ? "text-white/80" : "text-muted-foreground"}`}>({count})</span>
    </button>
  );
}
