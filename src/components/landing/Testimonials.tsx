import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "María L.",
    text: "Los huevos rotos son espectaculares y el trato del personal, inmejorable. Volveremos seguro.",
  },
  {
    name: "Javier R.",
    text: "Raciones generosísimas y precio muy ajustado. Comer aquí siempre es un acierto.",
  },
  {
    name: "Carmen P.",
    text: "Las croquetas son de las mejores que he probado en Valladolid. Personal amable y cercano.",
  },
  {
    name: "Diego S.",
    text: "Pinchos y tostas variadas, todo riquísimo. Una de las mejores opciones de la zona de Panaderos.",
  },
];

export function Testimonials() {
  return (
    <section id="opiniones" className="bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-end gap-10 md:grid-cols-2">
          <div className="reveal">
            <span className="divider-gold" />
            <h2 className="mt-5 font-display text-4xl md:text-5xl">Lo que dicen nuestros clientes</h2>
          </div>
          <div className="reveal flex items-center gap-6 md:justify-end">
            <div className="text-right">
              <p className="font-display text-5xl text-wine leading-none">4,6<span className="text-2xl text-muted-foreground">/5</span></p>
              <p className="mt-1 text-sm text-muted-foreground">Más de 700 opiniones</p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Valoración media</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className="reveal hover-lift relative rounded-2xl bg-card p-7 shadow-soft"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Quote className="absolute right-5 top-5 h-8 w-8 text-gold/40" />
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground/90 leading-relaxed">"{r.text}"</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-ink">— {r.name}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 text-center reveal">
          <a
            href="https://www.google.com/search?q=Restaurante+River+Valley+Valladolid"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-wine px-7 py-3.5 text-sm font-semibold text-wine transition-all hover:bg-wine hover:text-cream"
          >
            Ver más opiniones →
          </a>
        </div>
      </div>
    </section>
  );
}
