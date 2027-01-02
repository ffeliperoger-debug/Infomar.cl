import { toast } from "sonner";
import { openAdvertising } from "@/lib/advertise";
import { trackEvent } from "@/lib/analytics";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { PhotoGallery, exampleSlides } from "@/components/BusinessListing";
import { examplePhotoUrl, examples } from "@/data/examples";
import type { Place } from "@/data/places";
import { useI18n } from "@/store/i18n";
import {
  Facebook, Instagram, MessageCircle, Globe, MapPin, Clock, Phone, Mail, X, ImagePlus,
} from "lucide-react";

interface Props {
  place: Place | null;
  onClose: () => void;
}

export function PlaceModal({ place, onClose }: Props) {
  const { t, tx, lang } = useI18n();

  if (!place) return null;

  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const isExample = !!place.exampleHref;
  const example = isExample ? examples[place.category] : undefined;
  const Icon = example?.icon ?? place.icon;
  const iconColor = example?.color ?? place.color;
  const slides = example
    ? example.photos.map((id, i) => {
        const label = `${l("Ejemplo", "Example")}, ${tx(place.category)}, ${l("foto", "photo")} ${i + 1}`;
        return {
          label,
          content: (
            <div className="relative h-full">
              <img src={examplePhotoUrl(id)} alt={label} className="h-full w-full object-cover" />
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center text-5xl font-extrabold uppercase tracking-widest text-white/60 [text-shadow:0_1px_6px_rgb(0_0_0/0.45)] sm:text-6xl">
                {l("Ejemplo", "Example")}
              </span>
            </div>
          ),
        };
      })
    : isExample
    ? exampleSlides(l)
    : place.images.map((src, i) => {
        const label = `${tx(place.name)}, ${l("foto", "photo")} ${i + 1}`;
        return { label, content: <img src={src} alt={label} className="h-full w-full object-cover" /> };
      });

  const phoneHref = place.phone ? `tel:${place.phone.replace(/\s/g, "")}` : null;
  // Solo los celulares (+56 9) tienen WhatsApp; los teléfonos fijos no llevan ese botón.
  const waNumber = place.whatsapp ?? place.phone?.replace(/\D/g, "").match(/^569\d{8}$/)?.[0];
  const waHref = waNumber ? `https://wa.me/${waNumber}` : null;

  const social = [
    place.facebook && { icon: Facebook, label: "Facebook", href: place.facebook, color: "bg-[#1877F2]" },
    place.instagram && { icon: Instagram, label: "Instagram", href: place.instagram, color: "bg-gradient-to-br from-fuchsia-500 to-orange-500" },
    place.website && { icon: Globe, label: place.websiteLabel ? tx(place.websiteLabel) : t("modal.website"), href: place.website, color: "bg-primary" },
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href: string; color: string }[];

  // El ejemplo no tiene un negocio detrás: sus botones explican qué hará el aviso real.
  const explainExample = (event: React.MouseEvent) => {
    const contact = (event.target as HTMLElement).closest<HTMLElement>("[data-contact]")?.dataset.contact;
    if (!isExample || !contact) return;
    event.preventDefault();
    event.stopPropagation();
    toast.info(
      contact === "call"
        ? l("Ejemplo: aquí se llama directo al teléfono del negocio.", "Example: this calls the business directly.")
        : l(`Ejemplo: aquí se abre el ${contact} del negocio.`, `Example: this opens the business's ${contact}.`),
      { id: "ejemplo" },
    );
  };

  return (
    <Dialog open={!!place} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="flex max-h-[86dvh] w-[calc(100%-1.5rem)] max-w-xl flex-col gap-0 overflow-hidden rounded-3xl border-0 p-0 [&>button:last-child]:hidden">
        <button
          onClick={onClose}
          aria-label={lang === "EN" ? "Close" : "Cerrar"}
          className="absolute top-4 right-4 z-30 w-11 h-11 grid place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border hover:bg-background shadow-soft"
        >
          <X className="w-5 h-5" />
        </button>

        <div onClickCapture={explainExample} className={`min-h-0 flex-1 overflow-y-auto bg-card px-6 pt-4 md:px-8 space-y-5 ${isExample ? "pb-28" : "pb-6 md:pb-8"}`}>
          <div className="space-y-2">
            <div className="flex items-center gap-3 pr-12">
              <div className={`grid shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-white ${isExample ? "size-20" : "size-16"}`}>
                {isExample ? (
                  <div className={`grid size-full place-content-center bg-gradient-to-br text-center text-base font-extrabold leading-tight text-white ${iconColor ?? "from-sky-500 to-blue-700"}`}>
                    <span>Logo</span>
                    <span>{l("empresa", "company")}</span>
                  </div>
                ) : Icon ? (
                  <div className={`grid size-full place-items-center bg-gradient-to-br ${iconColor} text-white`}>
                    <Icon className="size-9" aria-hidden="true" />
                  </div>
                ) : place.logo ? (
                  <img src={place.logo} alt={place.name} className="h-full w-full object-contain p-1" />
                ) : (
                  <div className="flex flex-col items-center text-muted-foreground">
                    <ImagePlus className="w-5 h-5" />
                    <span className="text-[10px] mt-1">Logo</span>
                  </div>
                )}
              </div>
              <span className="text-xs uppercase tracking-[0.18em] font-bold text-primary">{tx(place.category)}</span>
            </div>
            <h2 className="font-display text-lg md:text-2xl font-extrabold leading-tight text-foreground">{tx(place.name)}</h2>
          </div>

          {place.nearest && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-base font-semibold leading-snug text-amber-950">
              {tx(place.nearest)}
            </p>
          )}

          {slides.length > 0 && (
            <div className="-mx-6 md:-mx-8">
              <PhotoGallery
                key={place.id}
                slides={slides}
              />
            </div>
          )}

          {place.description && (
            <p className="text-sm md:text-base text-foreground/85 leading-relaxed">
              {tx(place.description)}
            </p>
          )}

          {place.hours && <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
            <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-display font-bold text-sm text-foreground">{tx("Horario de atención")}</h4>
              <p className="text-sm text-foreground/80 mt-0.5">{tx(place.hours)}</p>
            </div>
          </div>}

          {place.spots && (
            <ul className="divide-y divide-border rounded-xl border border-border">
              {place.spots.map((spot) => (
                <li key={spot.address} className="flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="text-base font-semibold leading-snug text-foreground">{tx(spot.address)}</p>
                    <p className="text-sm text-foreground/75">{spot.locality}</p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spot.map)}`}
                    onClick={() => trackEvent("place_contact", { item_name: place.name, action_type: "directions" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("modal.directions")}: ${spot.address}, ${spot.locality}`}
                    className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-sm font-bold text-primary-foreground transition-colors hover:bg-ocean-deep"
                  >
                    <MapPin className="size-4" aria-hidden="true" />
                    {t("modal.directions")}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {place.address && (
            <p className="flex items-start gap-2 text-sm text-foreground/80">
              <MapPin className="mt-0.5 w-4 h-4 shrink-0 text-primary" /> {tx(place.address)}
            </p>
          )}

          {(place.phone || place.email) && (
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {place.phone && (
                <a
                  href={phoneHref ?? undefined}
                  data-contact="call"
                  onClick={() => trackEvent("place_contact", { item_name: place.name, action_type: "call" })}
                  className="flex min-h-11 items-center gap-2 text-base font-semibold text-primary underline underline-offset-4"
                >
                  <Phone className="w-4 h-4" /> {place.phone}
                </a>
              )}
              {place.email && (
                <div className="flex items-center gap-2 text-foreground/80">
                  <Mail className="w-4 h-4 text-primary" /> {place.email}
                </div>
              )}
            </div>
          )}

          {(place.mapsQuery || phoneHref || waHref || social.length > 0) && (
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-muted-foreground mb-3 text-center">
                {t("modal.contact")}
              </h3>

              {isExample && (
                <p className="mb-3 text-center text-sm text-foreground/80">
                  {l("En tu aviso, estos botones llaman y abren las redes de tu negocio.", "In your listing, these buttons call your business and open its social media.")}
                </p>
              )}

              <div className="grid grid-cols-2 gap-3">
                {place.mapsQuery && (
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${place.mapsQuery}`}
                    onClick={() => trackEvent("place_contact", { item_name: place.name, action_type: "directions" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-br from-primary to-ocean-deep text-primary-foreground font-bold text-sm shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
                  >
                    <MapPin className="w-4 h-4" />
                    {t("modal.directions")}
                  </a>
                )}
                {phoneHref && (
                  <a
                    href={phoneHref}
                    data-contact="call"
                    onClick={() => trackEvent("place_contact", { item_name: place.name, action_type: "call" })}
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-br from-primary to-ocean-deep text-primary-foreground font-bold text-sm shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    {t("modal.call")}
                  </a>
                )}
                {waHref && (
                  <a
                    href={waHref}
                    data-contact="WhatsApp"
                    onClick={() => trackEvent("place_contact", { item_name: place.name, action_type: "whatsapp" })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] text-white font-bold text-sm shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                )}
                {place.email && (
                  <a
                    href={`mailto:${place.email}`}
                    className="min-h-12 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm shadow-soft hover:bg-amber-400 hover:-translate-y-0.5 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                    Enviar correo
                  </a>
                )}
                {social.map((b, i) => (
                  <a
                    key={i}
                    href={b.href}
                    data-contact={b.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={b.label}
                    className={`${b.color} min-h-12 text-white inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold text-sm hover:-translate-y-0.5 transition-all shadow-soft`}
                  >
                    <b.icon className="w-5 h-5" />
                    <span>{b.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        {isExample && (
          <a
            href={place.exampleHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => {
              trackEvent("advertising_click", { action_type: "contact" });
              openAdvertising(event, { plan: "categoria", place: place.category });
            }}
            className="absolute inset-x-4 bottom-4 z-20 flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-green-700 px-3 py-2 font-bold text-white shadow-lg transition-colors hover:bg-green-800"
          >
            <MessageCircle className="size-7 shrink-0" aria-hidden="true" />
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-base">{l("Ejemplo: espacio disponible", "Example: space available")}</span>
              <span className="block text-lg font-extrabold">{l("Publica aquí", "Advertise here")}</span>
            </span>
          </a>
        )}
      </DialogContent>
    </Dialog>
  );
}
