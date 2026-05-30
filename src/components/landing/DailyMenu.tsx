import spread from "@/assets/spread.jpg";

export function DailyMenu() {
  return (
    <section className="relative isolate overflow-hidden py-28 lg:py-36">
      <img
        src={spread}
        alt="Surtido de raciones españolas en mesa"
        width={1400}
        height={1000}
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/70 to-ink/40" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl text-cream md:text-5xl">
            Tu menú diario favorito <em className="text-gold not-italic">en Valladolid</em>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/85">
            Opciones variadas elaboradas cada día con ingredientes frescos y cocina
            tradicional. Primero, segundo, bebida y pan a un precio inmejorable.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="tel:+34983349687"
              className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-ink shadow-elegant transition-all hover:translate-y-[-2px]"
            >
              Consultar disponibilidad
            </a>
            <a
              href="#reservas"
              className="inline-flex items-center gap-2 rounded-full border border-cream/50 px-7 py-3.5 text-sm font-semibold text-cream transition-all hover:bg-cream hover:text-ink"
            >
              Reservar para hoy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
