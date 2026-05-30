import barPinchos from "@/assets/bar-pinchos.jpg";

export function About() {
  return (
    <section id="nosotros" className="relative bg-muted py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div className="reveal img-zoom relative aspect-[4/5] overflow-hidden rounded-3xl shadow-elegant">
          <img
            src={barPinchos}
            alt="Barra de pinchos del Restaurante River Valley"
            width={1400}
            height={1000}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-cream/95 px-5 py-4 backdrop-blur">
            <div>
              <p className="font-display text-2xl text-wine">+15 años</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">en Valladolid</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-display text-2xl text-wine">+700</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">reseñas verificadas</p>
            </div>
          </div>
        </div>

        <div className="reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
            Tradición, sabor y <em className="text-wine not-italic">cercanía</em>
          </h2>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-foreground/90">
            <p>
              <strong>Restaurante River Valley</strong> es uno de los establecimientos
              gastronómicos mejor valorados de la zona de Panaderos en Valladolid.
            </p>
            <p>
              Somos especialistas en cocina española tradicional, raciones para compartir,
              pinchos, tostas y menú del día.
            </p>
            <p>
              Nuestro objetivo es ofrecer comida de calidad, cantidades generosas y una
              atención cercana que haga que cada cliente se sienta como en casa.
            </p>
          </div>

          <a
            href="#especialidades"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-wine bg-transparent px-7 py-3.5 text-sm font-semibold text-wine transition-all hover:bg-wine hover:text-cream"
          >
            Conócenos →
          </a>
        </div>
      </div>
    </section>
  );
}
