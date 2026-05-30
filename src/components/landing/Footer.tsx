import { Facebook, Instagram, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-wine text-cream font-display text-lg font-semibold">RV</span>
            <span className="font-display text-lg text-cream">Restaurante River Valley</span>
          </div>
          <p className="mt-5 text-sm leading-relaxed">
            Cocina española casera, raciones abundantes y pinchos en el corazón de Valladolid.
          </p>
        </div>

        <div>
          <h4 className="font-display text-base text-cream">Enlaces rápidos</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#inicio" className="hover:text-gold">Inicio</a></li>
            <li><a href="#carta" className="hover:text-gold">Carta</a></li>
            <li><a href="#nosotros" className="hover:text-gold">Sobre nosotros</a></li>
            <li><a href="#opiniones" className="hover:text-gold">Opiniones</a></li>
            <li><a href="#reservas" className="hover:text-gold">Reservas</a></li>
            <li><a href="#contacto" className="hover:text-gold">Contacto</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-cream">Contacto</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-gold" />
              <span>C. de Panaderos, 35 · 47004 Valladolid</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-gold" />
              <a href="tel:+34983349687" className="hover:text-gold">+34 983 34 96 87</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-base text-cream">Síguenos</h4>
          <div className="mt-4 flex gap-3">
            <a aria-label="Instagram" href="#" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 hover:border-gold hover:text-gold">
              <Instagram className="h-4 w-4" />
            </a>
            <a aria-label="Facebook" href="#" className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 hover:border-gold hover:text-gold">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-cream/60 md:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Restaurante River Valley. Todos los derechos reservados.</p>
          <ul className="flex gap-5">
            <li><a href="#" className="hover:text-gold">Aviso legal</a></li>
            <li><a href="#" className="hover:text-gold">Política de privacidad</a></li>
            <li><a href="#" className="hover:text-gold">Política de cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
