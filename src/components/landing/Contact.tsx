import { MapPin, Phone, Clock } from "lucide-react";

const schedule = [
  { d: "Lunes", h: "Cerrado", closed: true },
  { d: "Martes", h: "7:00 – 24:00" },
  { d: "Miércoles", h: "7:00 – 24:00" },
  { d: "Jueves", h: "7:00 – 24:00" },
  { d: "Viernes", h: "7:00 – 24:00" },
  { d: "Sábado", h: "8:30 – 24:00" },
  { d: "Domingo", h: "8:30 – 24:00" },
];

export function Contact() {
  return (
    <section id="contacto" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl md:text-5xl">Visítanos</h2>
          <p className="mt-4 text-muted-foreground">
            Estamos en pleno centro de Valladolid, en la calle de Panaderos.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <div className="reveal space-y-8">
            <Block icon={<MapPin />} title="Dirección">
              <p>Restaurante River Valley</p>
              <p>C. de Panaderos, 35</p>
              <p>47004 Valladolid · España</p>
            </Block>

            <Block icon={<Phone />} title="Teléfono">
              <a href="tel:+34983349687" className="text-lg font-semibold text-wine hover:text-wine/80">
                +34 983 34 96 87
              </a>
            </Block>

            <Block icon={<Clock />} title="Horarios">
              <ul className="space-y-2">
                {schedule.map((s) => (
                  <li key={s.d} className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0">
                    <span className="font-medium text-ink">{s.d}</span>
                    <span className={s.closed ? "text-wine font-semibold" : "text-foreground/80"}>{s.h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Los horarios pueden variar en festivos y fechas especiales.
              </p>
            </Block>
          </div>

          <div className="reveal img-zoom relative overflow-hidden rounded-3xl shadow-elegant aspect-[4/5] lg:aspect-auto lg:min-h-[520px]">
            <iframe
              title="Mapa Restaurante River Valley"
              src="https://www.google.com/maps?q=Calle+de+Panaderos+35,+47004+Valladolid&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Block({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-7 shadow-soft">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-wine text-cream">{icon}</span>
        <h3 className="font-display text-2xl text-ink">{title}</h3>
      </div>
      <div className="mt-5 text-foreground/85 leading-relaxed">{children}</div>
    </div>
  );
}
