import { useEffect, useRef, useState, type ReactNode } from "react";
import { Camera, ChevronLeft, ChevronRight, Clock, MapPin, Pause, Phone, Play } from "lucide-react";
import type { BusinessData } from "@/data/categories";
import { useI18n } from "@/store/i18n";

const photoDuration = 4000;

/** Mismo orden de fotos para todos los negocios. */
const examplePhotos = [
  { es: "La entrada", en: "The entrance", color: "from-cyan-700 to-blue-900" },
  { es: "El interior", en: "The interior", color: "from-teal-700 to-emerald-900" },
  { es: "Lo que ofrece", en: "What it offers", color: "from-orange-700 to-red-900" },
  { es: "Un detalle", en: "A close-up", color: "from-violet-700 to-purple-900" },
  { es: "El entorno", en: "The surroundings", color: "from-sky-700 to-indigo-900" },
];

export function PhotoGallery({ slides }: { slides: { label: string; content: ReactNode }[] }) {
  const { lang } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const [{ i, previous, direction }, setSlide] = useState({ i: 0, previous: -1, direction: 1 });
  const [playing, setPlaying] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  const move = (step: number) =>
    setSlide((slide) => ({ i: (slide.i + step + slides.length) % slides.length, previous: slide.i, direction: step }));

  useEffect(() => {
    if (!playing || slides.length < 2) return;
    const timer = setTimeout(() => move(1), photoDuration);
    return () => clearTimeout(timer);
  });

  const buttonClass = "inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 text-base font-semibold text-foreground hover:bg-primary/5";

  return (
    <div role="group" aria-label={l("Galería de fotos", "Photo gallery")}>
      <div
        data-gallery
        className="relative aspect-[4/3] overflow-hidden bg-muted"
        onTouchStart={(event) => {
          touchStart.current = event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start || slides.length < 2) return;
          const dx = event.changedTouches[0].clientX - start.x;
          const dy = event.changedTouches[0].clientY - start.y;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
        }}
        onClick={() => setPlaying(false)}
      >
        {slides.map((slide, idx) => (
          <div
            key={`${idx}-${idx === i ? "active" : idx === previous ? "outgoing" : "idle"}`}
            data-hero-slide
            aria-hidden={idx !== i}
            className={`absolute inset-0 ${idx === i ? "z-[1]" : idx !== previous ? "invisible" : ""}`}
            style={previous < 0 ? undefined : {
              animationName: idx === i ? (direction > 0 ? "photo-enter-right" : "photo-enter-left")
                : idx === previous ? (direction > 0 ? "photo-exit-left" : "photo-exit-right") : undefined,
            }}
          >
            {slide.content}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="flex items-center justify-between gap-2 px-4 pt-3">
          <button type="button" className={buttonClass} onClick={() => move(-1)} aria-label={l("Foto anterior", "Previous photo")}>
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <span className="text-base font-semibold tabular-nums text-foreground">{i + 1} {l("de", "of")} {slides.length}</span>
          <button type="button" className={buttonClass} onClick={() => setPlaying((value) => !value)}>
            {playing ? <Pause className="size-5" aria-hidden="true" /> : <Play className="size-5" aria-hidden="true" />}
            {playing ? l("Pausar", "Pause") : l("Seguir", "Play")}
          </button>
          <button type="button" className={buttonClass} onClick={() => move(1)} aria-label={l("Foto siguiente", "Next photo")}>
            <ChevronRight className="size-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

interface Props {
  /** Rubro ya traducido: Hotel, Pizzería, Gásfiter… */
  type: string;
  place: string;
  /** Datos del negocio. Sin ellos se muestra el ejemplo. */
  business?: BusinessData;
  name?: string;
  contactHref?: string;
}

/** Formato único de todos los servicios: logo, fotos, teléfono, dirección y horario, siempre en ese orden. */
export function BusinessListing({ type, place, business, name, contactHref }: Props) {
  const { lang } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const title = name ?? l("Nombre del negocio", "Business name");
  const initials = title.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
  const slides = business
    ? business.photos.map((src, idx) => {
        const label = `${title}, ${l("foto", "photo")} ${idx + 1}`;
        return { label, content: <img src={src} alt={label} className="h-full w-full object-cover" /> };
      })
    : examplePhotos.map((photo) => {
        const label = l(photo.es, photo.en);
        return {
          label,
          content: (
            <div className={`flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${photo.color} text-white`}>
              <Camera className="size-9" aria-hidden="true" />
              <span className="text-3xl font-extrabold uppercase tracking-wide">{l("Ejemplo", "Example")}</span>
              <span className="text-lg font-bold">{label}</span>
            </div>
          ),
        };
      });
  const details = [
    { icon: Phone, label: l("Teléfono", "Phone"), text: business?.phone, example: l("Aquí va el teléfono", "The phone number goes here") },
    { icon: MapPin, label: l("Dirección", "Address"), text: business?.address, example: l("Aquí va la dirección", "The address goes here") },
    { icon: Clock, label: l("Horario", "Opening hours"), text: business?.hours, example: l("Aquí va el horario", "The opening hours go here") },
  ];

  return (
    <div data-listing className="my-2 overflow-hidden rounded-xl border border-border bg-card">
      {!business && (
        <div className="bg-primary px-4 py-3 text-base text-primary-foreground">
          <p className="text-lg font-extrabold">{l("Ejemplo", "Example")}</p>
          <p className="font-semibold">{l("Espacio disponible, publica con nosotros", "Space available, advertise with us")}</p>
        </div>
      )}
      <div className="flex items-center gap-3 p-4">
        <span className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-full border border-border bg-primary/10 text-base font-bold text-primary">
          {business?.logo ? <img src={business.logo} alt="" className="h-full w-full object-cover" /> : business ? initials : "Logo"}
        </span>
        <div className="min-w-0">
          <p className="font-display text-lg font-bold leading-tight text-foreground">{title}</p>
          <p className="mt-0.5 text-base text-foreground/80">{type} · {place}</p>
        </div>
      </div>
      {slides.length > 0 && <PhotoGallery slides={slides} />}
      <dl className="space-y-3 p-4 text-base">
        {details.map(({ icon: Icon, label, text, example }) => (business && !text ? null : (
          <div key={label} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <dt className="font-bold text-foreground">{label}</dt>
              <dd className="text-foreground/80">{text ?? example}</dd>
            </div>
          </div>
        )))}
      </dl>
      {business?.phone && (
        <a href={`tel:${business.phone.replace(/[^\d+]/g, "")}`} className="mx-4 mb-4 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-base font-bold text-primary-foreground">
          <Phone className="size-5" aria-hidden="true" />
          {l("Llamar", "Call")}
        </a>
      )}
      {!business && contactHref && (
        <a href={contactHref} className="mx-4 mb-4 flex min-h-12 items-center justify-center rounded-lg border-2 border-primary px-4 text-center text-base font-bold text-primary hover:bg-primary/5">
          {l("¿Tienes un negocio así? Cuéntanos", "Have a business like this? Tell us")}
        </a>
      )}
    </div>
  );
}
