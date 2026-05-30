import { MapPin, Star, UtensilsCrossed, MessageSquareQuote } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden">
      <img
        src={hero}
        alt="Interior del Restaurante River Valley con barra de pinchos y jamones"
        width={1920}
        height={1280}
        className="absolute inset-0 -z-10 h-full w-full object-cover animate-zoom-in"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/55 to-ink/80" />

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-40 lg:px-8 lg:pb-24">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-ink/30 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Desde el centro de Valladolid
          </span>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[1.02] text-cream text-balance">
            Cocina española casera en el{" "}
            <span className="italic text-gold">corazón de Valladolid</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/85 text-pretty">
            Raciones abundantes, pinchos tradicionales y menú del día con una valoración
            de <strong className="text-cream">4,6 sobre 5</strong> por cientos de clientes.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#reservas"
              className="group inline-flex items-center gap-2 rounded-full bg-wine px-7 py-3.5 text-sm font-semibold text-cream shadow-elegant transition-all hover:translate-y-[-2px] hover:bg-wine/90"
            >
              Reservar mesa
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#carta"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 bg-cream/5 px-7 py-3.5 text-sm font-semibold text-cream backdrop-blur transition-all hover:border-gold hover:text-gold"
            >
              Ver carta
            </a>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-5 text-cream/90 md:grid-cols-4">
            <TrustBadge icon={<Star className="h-4 w-4 fill-gold text-gold" />} label="4,6 / 5 valoración" />
            <TrustBadge icon={<MessageSquareQuote className="h-4 w-4 text-gold" />} label="+700 reseñas" />
            <TrustBadge icon={<MapPin className="h-4 w-4 text-gold" />} label="Centro de Valladolid" />
            <TrustBadge icon={<UtensilsCrossed className="h-4 w-4 text-gold" />} label="Cocina tradicional" />
          </ul>
        </div>
      </div>
    </section>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <li className="flex items-center gap-2.5 text-sm">
      <span className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 bg-cream/5 backdrop-blur">
        {icon}
      </span>
      <span>{label}</span>
    </li>
  );
}
