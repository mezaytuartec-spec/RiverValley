const groups = [
  {
    title: "Entrantes",
    items: [
      { name: "Croquetas caseras", desc: "Bechamel artesanal, rebozado crujiente." },
      { name: "Patatas bravas", desc: "Con salsa brava y alioli de la casa." },
      { name: "Torreznos", desc: "Crujientes y dorados al punto." },
    ],
  },
  {
    title: "Raciones para compartir",
    items: [
      { name: "Huevos rotos con jamón", desc: "Especialidad de la casa." },
      { name: "Calamares fritos", desc: "Rebozado fino, frescos del día." },
      { name: "Calamar a la plancha", desc: "Aceite de oliva y limón." },
    ],
  },
  {
    title: "Pinchos y tostas",
    items: [
      { name: "Pincho de tortilla", desc: "Jugosa y poco cuajada." },
      { name: "Tortilla española", desc: "Receta de siempre." },
      { name: "Tostas variadas", desc: "Pan tostado y toppings de temporada." },
    ],
  },
  {
    title: "Postres",
    items: [
      { name: "Tarta de queso", desc: "Cremosa por dentro, caramelizada por fuera." },
      { name: "Postres caseros", desc: "Pregunta por los del día." },
    ],
  },
];

export function MenuSection() {
  return (
    <section id="carta" className="bg-ink py-24 text-cream lg:py-32">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl text-cream md:text-5xl">Carta destacada</h2>
          <p className="mt-4 text-cream/70">
            Una selección de nuestra carta. Pregunta al personal por la pizarra del día.
          </p>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          {groups.map((g, i) => (
            <div key={g.title} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <h3 className="font-display text-2xl text-gold">{g.title}</h3>
              <div className="mt-5 h-px w-full bg-cream/15" />
              <ul className="mt-5 space-y-5">
                {g.items.map((it) => (
                  <li key={it.name} className="group">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-display text-lg text-cream">{it.name}</p>
                      <span className="h-px flex-1 translate-y-[-4px] bg-cream/15 transition-colors group-hover:bg-gold/60" />
                    </div>
                    <p className="mt-1 text-sm text-cream/70">{it.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center reveal">
          <a
            href="#reservas"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink shadow-elegant transition-all hover:translate-y-[-2px] hover:bg-gold/90"
          >
            Ver carta completa
          </a>
        </div>
      </div>
    </section>
  );
}
