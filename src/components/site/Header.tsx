import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, Phone, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div
          className={cn(
            "glass rounded-2xl flex items-center justify-between px-4 sm:px-6 py-3 transition-all",
            scrolled && "shadow-elegant"
          )}
        >
          <Link to="/" className="flex items-center gap-2.5 min-w-0">
            <div className="h-10 w-10 shrink-0 rounded-xl bg-hero grid place-items-center text-white shadow-elegant">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm sm:text-base leading-tight truncate">
                Mukta Services
              </div>
              <div className="text-[10px] sm:text-xs text-muted-foreground leading-tight truncate">
                Grahak E Seva Kendra
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="px-4 py-2 rounded-lg text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors data-[status=active]:text-primary data-[status=active]:bg-primary/10"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <Button asChild variant="default" size="sm" className="bg-hero text-white hover:opacity-90 shadow-elegant">
              <a href="tel:+919999999999">
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </Button>
          </div>

          <button
            className="md:hidden h-10 w-10 grid place-items-center rounded-lg hover:bg-secondary"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden glass rounded-2xl mt-2 p-3 flex flex-col gap-1 shadow-elegant">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                activeOptions={{ exact: l.to === "/" }}
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-secondary data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <Button asChild className="mt-2 bg-hero text-white">
              <a href="tel:+919999999999"><Phone className="h-4 w-4" /> Call Now</a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
