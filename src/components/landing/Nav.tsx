import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#carta", label: "Carta" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#galeria", label: "Galería" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-[0_2px_30px_-12px_rgba(0,0,0,0.15)]"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#inicio" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-wine text-cream font-display text-lg font-semibold transition-transform group-hover:scale-105">
            RV
          </span>
          <span className={cn("flex flex-col leading-tight", scrolled ? "text-ink" : "text-cream drop-shadow")}>
            <span className="font-display text-base font-semibold tracking-wide">River Valley</span>
            <span className="text-[10px] uppercase tracking-[0.22em] opacity-80">Restaurante · Valladolid</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "relative text-sm font-medium transition-colors hover:text-gold",
                  scrolled ? "text-ink/80" : "text-cream/90"
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+34983349687"
            className={cn(
              "inline-flex items-center gap-2 text-sm font-medium transition-colors",
              scrolled ? "text-ink hover:text-wine" : "text-cream hover:text-gold"
            )}
          >
            <Phone className="h-4 w-4" /> 983 34 96 87
          </a>
          <a
            href="#reservas"
            className="inline-flex items-center rounded-full bg-wine px-5 py-2.5 text-sm font-semibold text-cream shadow-soft transition-all hover:bg-wine/90 hover:shadow-elegant"
          >
            Reservar mesa
          </a>
        </div>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen(true)}
          className={cn("lg:hidden p-2", scrolled ? "text-ink" : "text-cream")}
        >
          <Menu className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 bg-ink/95 text-cream lg:hidden animate-fade-in">
          <div className="flex items-center justify-between px-5 py-4">
            <span className="font-display text-lg">Menú</span>
            <button aria-label="Cerrar menú" onClick={() => setOpen(false)} className="p-2">
              <X className="h-6 w-6" />
            </button>
          </div>
          <ul className="flex flex-col items-center gap-6 py-12">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl tracking-wide transition-colors hover:text-gold"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#reservas"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center rounded-full bg-wine px-6 py-3 text-sm font-semibold text-cream"
              >
                Reservar mesa
              </a>
            </li>
            <li>
              <a href="tel:+34983349687" className="inline-flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" /> 983 34 96 87
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
