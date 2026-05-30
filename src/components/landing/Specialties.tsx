import huevos from "@/assets/huevos-rotos.jpg";
import calamar from "@/assets/calamar.jpg";
import croquetas from "@/assets/croquetas.jpg";
import calBravas from "@/assets/calamares-bravas.jpg";
import torreznos from "@/assets/torreznos.jpg";
import tarta from "@/assets/tarta-queso.jpg";

const dishes = [
  { img: huevos, name: "Huevos Rotos", desc: "Patatas crujientes con huevos camperos y jamón ibérico." },
  { img: calamar, name: "Calamar a la Plancha", desc: "Calamar fresco a la plancha con aceite de oliva y limón." },
  { img: croquetas, name: "Croquetas Caseras", desc: "Bechamel cremosa, masa fina y crujiente al punto." },
  { img: calBravas, name: "Calamares y Bravas", desc: "Pareja clásica: calamares fritos y patatas con brava picante." },
  { img: torreznos, name: "Torreznos", desc: "Crujientes torreznos castellanos para abrir boca o compartir." },
  { img: tarta, name: "Tarta de Queso", desc: "Cremosa por dentro, caramelizada por fuera. La favorita de la casa." },
];

export function Specialties() {
  return (
    <section id="especialidades" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl md:text-5xl">Nuestras especialidades</h2>
          <p className="mt-4 text-muted-foreground">
            Los platos que nos han hecho ganarnos el cariño del barrio.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <article
              key={d.name}
              className="reveal group overflow-hidden rounded-2xl bg-card shadow-soft hover-lift"
              style={{ transitionDelay: `${i * 70}ms` }}
            >
              <div className="img-zoom aspect-[4/5] overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  width={900}
                  height={1100}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl text-ink">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
