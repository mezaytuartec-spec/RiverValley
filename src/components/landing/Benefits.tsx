import { Soup, ChefHat, Coins } from "lucide-react";

const items = [
  {
    icon: Soup,
    title: "Raciones abundantes",
    text: "Platos generosos pensados para compartir y disfrutar en mesa.",
  },
  {
    icon: ChefHat,
    title: "Cocina tradicional",
    text: "Recetas españolas elaboradas con producto y sabor auténtico.",
  },
  {
    icon: Coins,
    title: "Calidad-precio inmejorable",
    text: "Comer bien, con cantidades de verdad y sin gastar de más.",
  },
];

export function Benefits() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl md:text-5xl">
            Una experiencia que <em className="text-wine not-italic">sabe a casa</em>
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Tres motivos por los que cientos de clientes nos eligen cada semana.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((b, i) => (
            <article
              key={b.title}
              className="reveal hover-lift group rounded-2xl border border-border bg-card p-8 shadow-soft"
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-wine text-cream transition-transform group-hover:rotate-[-4deg]">
                <b.icon className="h-7 w-7" strokeWidth={1.6} />
              </div>
              <h3 className="mt-6 font-display text-2xl">{b.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
