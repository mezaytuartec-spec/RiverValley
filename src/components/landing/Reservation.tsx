import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CalendarCheck } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Introduce tu nombre").max(80),
  email: z.string().trim().email("Email no válido").max(180),
  phone: z.string().trim().min(6, "Teléfono no válido").max(30),
  date: z.string().min(1, "Selecciona fecha"),
  time: z.string().min(1, "Selecciona hora"),
  people: z.string().min(1, "Indica nº de personas"),
  type: z.enum(["reserva", "consulta", "evento"]),
  message: z.string().trim().max(800).optional(),
});

export function Reservation() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Revisa los campos");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("¡Solicitud enviada! Te confirmaremos en breve.");
      e.currentTarget.reset();
    }, 700);
  }

  return (
    <section id="reservas" className="relative bg-wine py-24 text-cream lg:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      <div className="relative mx-auto grid max-w-7xl items-start gap-14 px-5 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:px-8">
        <div className="reveal">
          <span className="inline-block h-0.5 w-14 bg-gold" />
          <h2 className="mt-5 font-display text-4xl md:text-5xl text-cream">Reserva tu mesa</h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/85">
            Disfruta de la auténtica cocina española en un ambiente cercano y familiar.
            Rellena el formulario y nos pondremos en contacto contigo.
          </p>

          <div className="mt-10 space-y-5 text-cream/90">
            <Row label="Llámanos" value="+34 983 34 96 87" href="tel:+34983349687" />
            <Row label="Dirección" value="C. de Panaderos, 35 — Valladolid" />
            <Row label="Aforo grupos" value="Sí, eventos y celebraciones" />
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="reveal rounded-3xl bg-cream p-7 text-foreground shadow-elegant lg:p-10"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Nombre" name="name" required placeholder="Tu nombre" />
            <Field label="Email" name="email" type="email" required placeholder="tu@email.com" />
            <Field label="Teléfono" name="phone" type="tel" required placeholder="600 000 000" />
            <Field label="Nº personas" name="people" type="number" min={1} max={40} required placeholder="2" />
            <Field label="Fecha" name="date" type="date" required />
            <Field label="Hora" name="time" type="time" required />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink">
              Tipo de solicitud
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { v: "reserva", l: "Reserva" },
                { v: "consulta", l: "Consulta" },
                { v: "evento", l: "Evento de grupo" },
              ].map((o, i) => (
                <label
                  key={o.v}
                  className="cursor-pointer rounded-lg border border-border bg-background px-3 py-2.5 text-center text-sm transition-all has-[:checked]:border-wine has-[:checked]:bg-wine has-[:checked]:text-cream"
                >
                  <input type="radio" name="type" value={o.v} defaultChecked={i === 0} className="sr-only" />
                  {o.l}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink">
              Mensaje (opcional)
            </label>
            <textarea
              name="message"
              rows={3}
              maxLength={800}
              placeholder="Alergias, preferencias, ocasión especial…"
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-wine focus:outline-none focus:ring-2 focus:ring-wine/30"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-7 py-4 text-sm font-semibold text-cream shadow-elegant transition-all hover:translate-y-[-2px] hover:bg-wine/90 disabled:opacity-70"
          >
            <CalendarCheck className="h-4 w-4" />
            {submitting ? "Enviando…" : "Solicitar reserva"}
          </button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Al enviar aceptas nuestra política de privacidad.
          </p>
        </form>
      </div>
    </section>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start gap-4 border-t border-cream/15 pt-5">
      <span className="w-28 text-xs uppercase tracking-widest text-gold">{label}</span>
      {href ? (
        <a href={href} className="text-base font-medium hover:text-gold">
          {value}
        </a>
      ) : (
        <span className="text-base font-medium">{value}</span>
      )}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  ...rest
}: { label: string; name: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-wider text-ink">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        {...rest}
        className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-wine focus:outline-none focus:ring-2 focus:ring-wine/30"
      />
    </div>
  );
}
