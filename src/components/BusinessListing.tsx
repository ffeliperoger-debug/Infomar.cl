import { useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Camera, ChevronLeft, ChevronRight, Clock, MapPin, Phone } from "lucide-react";
import type { BusinessData } from "@/data/categories";
import { useI18n } from "@/store/i18n";

const photoDuration = 4000;
const minSwipe = 40;

/** Mismo orden de fotos para todos los negocios. */
const examplePhotos = [
  { es: "La entrada", en: "The entrance", color: "from-cyan-700 to-blue-900" },
  { es: "El interior", en: "The interior", color: "from-teal-700 to-emerald-900" },
  { es: "Lo que ofrece", en: "What it offers", color: "from-orange-700 to-red-900" },
  { es: "Un detalle", en: "A close-up", color: "from-violet-700 to-purple-900" },
  { es: "El entorno", en: "The surroundings", color: "from-sky-700 to-indigo-900" },
];

/** Fotos de muestra para los espacios que todavía no tienen negocio. */
export const exampleSlides = (l: (es: string, en: string) => string) => examplePhotos.map((photo) => {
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

export function PhotoGallery({ slides }: { slides: { label: string; content: ReactNode }[] }) {
  const { lang } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const [viewport, embla] = useEmblaCarousel({ loop: slides.length > 1 });
  const [i, setI] = useState(0);

  // Avanza sola; mientras el dedo está sobre la foto espera, y después sigue.
  useEffect(() => {
    if (!embla) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const still = slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stop = () => clearTimeout(timer);
    const restart = () => {
      stop();
      if (!still) timer = setTimeout(() => embla.scrollNext(), photoDuration);
    };
    const onSelect = () => {
      setI(embla.selectedScrollSnap());
      restart();
    };
    // Basta mover la foto un poco, aunque sea lento, para pasar a la siguiente.
    let start = { index: 0, x: 0 };
    const onDown = () => {
      stop();
      start = { index: embla.selectedScrollSnap(), x: embla.internalEngine().location.get() };
    };
    const onUp = () => {
      const contentSize = embla.rootNode().offsetWidth * slides.length;
      let moved = embla.internalEngine().location.get() - start.x;
      if (Math.abs(moved) > contentSize / 2) moved -= Math.sign(moved) * contentSize;
      if (Math.abs(moved) >= minSwipe && embla.selectedScrollSnap() === start.index) {
        if (moved < 0) embla.scrollNext();
        else embla.scrollPrev();
      }
      restart();
    };
    restart();
    embla.on("select", onSelect).on("reInit", onSelect).on("pointerDown", onDown).on("pointerUp", onUp);
    return () => {
      stop();
      embla.off("select", onSelect).off("reInit", onSelect).off("pointerDown", onDown).off("pointerUp", onUp);
    };
  }, [embla, slides.length]);

  const buttonClass = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border bg-card px-3 text-foreground hover:bg-primary/5";

  return (
    <div role="group" aria-label={l("Galería de fotos", "Photo gallery")}>
      <div ref={viewport} data-gallery className="aspect-[4/3] cursor-grab overflow-hidden bg-muted active:cursor-grabbing">
        <div className="flex h-full touch-pan-y">
          {slides.map((slide, idx) => (
            <div key={idx} aria-hidden={idx !== i} className="h-full min-w-0 shrink-0 grow-0 basis-full select-none">
              {slide.content}
            </div>
          ))}
        </div>
      </div>
      {slides.length > 1 && (
        <div className="flex items-center justify-between gap-2 px-4 pt-3">
          <button type="button" className={buttonClass} onClick={() => embla?.scrollPrev()} aria-label={l("Foto anterior", "Previous photo")}>
            <ChevronLeft className="size-6" aria-hidden="true" />
          </button>
          <span className="text-base font-semibold tabular-nums text-foreground">{i + 1} {l("de", "of")} {slides.length}</span>
          <button type="button" className={buttonClass} onClick={() => embla?.scrollNext()} aria-label={l("Foto siguiente", "Next photo")}>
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
    : exampleSlides(l);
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
        <a href={contactHref} target="_blank" rel="noopener noreferrer" className="mx-4 mb-4 flex min-h-12 items-center justify-center rounded-lg border-2 border-primary px-4 text-center text-base font-bold text-primary hover:bg-primary/5">
          {l("¿Tienes un negocio así? Cuéntanos", "Have a business like this? Tell us")}
        </a>
      )}
    </div>
  );
}
