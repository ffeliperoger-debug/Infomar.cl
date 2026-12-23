import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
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
  const [activeImg, setActiveImg] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const { t, tx, lang } = useI18n();

  useEffect(() => {
    if (!place) return;

    setActiveImg(0);
    carouselApi?.scrollTo(0);
  }, [place?.id, carouselApi]);

  useEffect(() => {
    if (!carouselApi) return;

    const onSelect = () => {
      setActiveImg(carouselApi.selectedScrollSnap());
    };

    onSelect();
    carouselApi.on("select", onSelect);
    carouselApi.on("reInit", onSelect);

    return () => {
      carouselApi.off("select", onSelect);
      carouselApi.off("reInit", onSelect);
    };
  }, [carouselApi]);

  if (!place) return null;

  const phoneHref = place.phone ? `tel:${place.phone.replace(/\s/g, "")}` : null;
  const waNumber = place.whatsapp ?? place.phone?.replace(/\D/g, "");
  const waHref = waNumber ? `https://wa.me/${waNumber}` : null;

  const social = [
    place.facebook && { icon: Facebook, label: "Facebook", href: place.facebook, color: "bg-[#1877F2]" },
    place.instagram && { icon: Instagram, label: "Instagram", href: place.instagram, color: "bg-gradient-to-br from-fuchsia-500 to-orange-500" },
    place.website && { icon: Globe, label: t("modal.website"), href: place.website, color: "bg-primary" },
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; href: string; color: string }[];

  return (
    <Dialog open={!!place} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden gap-0 rounded-3xl border-0 max-h-[92vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 grid place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border hover:bg-background shadow-soft"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-card p-6 md:p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-start gap-4 pr-12 md:pr-14">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-gradient-to-br from-muted to-background border-2 border-dashed border-border grid place-items-center overflow-hidden shadow-soft shrink-0">
                {place.logo ? (
                  <img src={place.logo} alt={place.name} className="h-full w-full rounded-xl bg-white object-contain p-1.5" />
                ) : (
                  <div className="flex flex-col items-center text-muted-foreground">
                    <ImagePlus className="w-6 h-6" />
                    <span className="text-[10px] mt-1">Logo</span>
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1" hidden={place.images.length === 0}>
                <Carousel
                  setApi={setCarouselApi}
                  opts={{ align: "start", loop: place.images.length > 1 }}
                  className="relative"
                >
                  <CarouselContent className="-ml-2">
                    {place.images.map((src, i) => (
                      <CarouselItem key={i} className="basis-full pl-2">
                        <div className="aspect-[16/10] overflow-hidden rounded-2xl border-2 border-primary/30 shadow-soft">
                          <img
                            src={src}
                            alt={`${place.name} ${i + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>

                  {place.images.length > 1 && (
                    <>
                      <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-md border-border shadow-soft hover:bg-background" />
                      <CarouselNext className="right-2 top-1/2 -translate-y-1/2 bg-background/90 backdrop-blur-md border-border shadow-soft hover:bg-background" />
                    </>
                  )}
                </Carousel>

                {place.images.length > 1 && (
                  <div className="mt-2 flex items-center justify-center gap-1.5">
                    {place.images.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => carouselApi?.scrollTo(i)}
                        aria-label={lang === "EN" ? `View photo ${i + 1}` : `Ver foto ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          activeImg === i ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/35 hover:bg-muted-foreground/60"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div>
              <span className="inline-block text-xs uppercase tracking-[0.18em] font-bold text-primary">
                {tx(place.category)}
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-1 leading-tight text-foreground">
                {tx(place.name)}
              </h2>
            </div>
          </div>

          <p className="text-sm md:text-base text-foreground/85 leading-relaxed">
            {tx(place.description)}
          </p>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50 border border-border">
            <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
            <div>
              <h4 className="font-display font-bold text-sm text-foreground">{tx("Horario de atención")}</h4>
              <p className="text-sm text-foreground/80 mt-0.5">{tx(place.hours)}</p>
            </div>
          </div>

          {(place.phone || place.email) && (
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              {place.phone && (
                <div className="flex items-center gap-2 text-foreground/80">
                  <Phone className="w-4 h-4 text-primary" /> {place.phone}
                </div>
              )}
              {place.email && (
                <div className="flex items-center gap-2 text-foreground/80">
                  <Mail className="w-4 h-4 text-primary" /> {place.email}
                </div>
              )}
            </div>
          )}

          {(phoneHref || waHref || social.length > 0) && (
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-muted-foreground mb-3 text-center">
                {t("modal.contact")}
              </h3>

              <div className="grid grid-cols-2 gap-3">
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
                {phoneHref && (
                  <a
                    href={phoneHref}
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
      </DialogContent>
    </Dialog>
  );
}
