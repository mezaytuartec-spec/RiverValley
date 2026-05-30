import { useState } from "react";
import { X } from "lucide-react";
import hero from "@/assets/hero.jpg";
import bar from "@/assets/bar-pinchos.jpg";
import interior from "@/assets/interior.jpg";
import spread from "@/assets/spread.jpg";
import huevos from "@/assets/huevos-rotos.jpg";
import calamar from "@/assets/calamar.jpg";
import croquetas from "@/assets/croquetas.jpg";
import torreznos from "@/assets/torreznos.jpg";

const images: { src: string; alt: string; span?: string }[] = [
  { src: hero, alt: "Barra y jamones", span: "md:col-span-2 md:row-span-2" },
  { src: huevos, alt: "Huevos rotos" },
  { src: croquetas, alt: "Croquetas caseras" },
  { src: bar, alt: "Pinchos en la barra", span: "md:col-span-2" },
  { src: interior, alt: "Comedor del restaurante" },
  { src: calamar, alt: "Calamar a la plancha" },
  { src: torreznos, alt: "Torreznos crujientes" },
  { src: spread, alt: "Mesa de raciones", span: "md:col-span-2" },
];

export function Gallery() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="galeria" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center reveal">
          <span className="divider-gold" />
          <h2 className="mt-5 font-display text-4xl md:text-5xl">Galería</h2>
          <p className="mt-4 text-muted-foreground">
            Un vistazo a nuestro local, nuestros platos y nuestro ambiente.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setOpen(img.src)}
              className={`reveal img-zoom group relative overflow-hidden rounded-2xl shadow-soft hover-lift ${img.span ?? ""}`}
              style={{ transitionDelay: `${i * 50}ms` }}
              aria-label={`Ampliar imagen: ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/15" />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/90 p-4 animate-fade-in"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            aria-label="Cerrar"
            onClick={() => setOpen(null)}
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={open}
            alt=""
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-elegant animate-zoom-in"
          />
        </div>
      )}
    </section>
  );
}
