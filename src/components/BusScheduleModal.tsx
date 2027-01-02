import { useEffect, useState } from "react";
import { ArrowRight, Bus, ExternalLink, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { busesByLocation, busUpdated, type BusDay } from "@/data/buses";
import type { LocationData } from "@/data/locations";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { useI18n } from "@/store/i18n";

interface Props {
  open: boolean;
  location: LocationData;
  onClose: () => void;
}

const dayOptions: Array<{ key: BusDay; label: string }> = [
  { key: "week", label: "Lunes a viernes" },
  { key: "saturday", label: "Sábado" },
  { key: "sunday", label: "Domingo" },
];

function todayInChile(): BusDay {
  const day = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    timeZone: "America/Santiago",
  }).format(new Date());
  return day === "Sat" ? "saturday" : day === "Sun" ? "sunday" : "week";
}

const optionClass = (active: boolean) =>
  cn(
    "min-h-11 rounded-xl border px-2 py-2 text-sm font-semibold leading-tight transition-colors",
    active
      ? "border-primary bg-primary text-primary-foreground"
      : "border-border bg-background text-foreground hover:border-primary/40",
  );

const contactClass =
  "inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-background px-3 text-sm font-semibold text-foreground hover:border-primary/40";

export function BusScheduleModal({ open, location, onClose }: Props) {
  const { lang, tx } = useI18n();
  const companies = busesByLocation[location.key] ?? [];
  const [companyId, setCompanyId] = useState("");
  const [routeId, setRouteId] = useState("");
  const [day, setDay] = useState<BusDay>("week");

  useEffect(() => {
    if (!open) return;
    setCompanyId("");
    setRouteId("");
    setDay(todayInChile());
  }, [open, location.key]);

  const company = companies.find((item) => item.id === companyId) ?? companies[0];
  const route = company?.routes.find((item) => item.id === routeId) ?? company?.routes[0];
  const departures = route?.days[day] ?? [];
  const note = route?.notes?.[day];
  const trackContact = (action: string) =>
    company && trackEvent("place_contact", { item_name: company.name, action_type: action });

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-xl p-0 overflow-hidden gap-0 rounded-3xl border-0 max-h-[86dvh] w-[calc(100%-1.5rem)] overflow-y-auto [&>button:last-child]:hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 grid place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border hover:bg-background shadow-soft"
          aria-label={tx("Cerrar")}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="min-w-0 bg-card p-5 md:p-8">
          <div className="pr-12">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-primary">
              <Bus className="w-4 h-4" />
              {tx("Transporte")}
            </span>
            <DialogTitle className="font-display text-2xl md:text-3xl font-extrabold mt-2 leading-tight text-foreground">
              {tx("Horario de los buses")}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-foreground/75">
              {tx(location.label)}
            </DialogDescription>
          </div>

          {!company ? (
            <p className="mt-6 rounded-xl border border-border bg-muted/40 px-4 py-4 text-sm font-semibold text-foreground">
              {tx("Información próximamente")}
            </p>
          ) : (
            <>
              <p className="mt-5 text-sm font-semibold text-foreground">
                {tx("Elige tu empresa y destino")}
              </p>
              <div
                className="mt-2 grid grid-cols-3 gap-2"
                role="group"
                aria-label={tx("Elige tu empresa y destino")}
              >
                {companies.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={item.id === company.id}
                    onClick={() => {
                      setCompanyId(item.id);
                      setRouteId("");
                    }}
                    className={optionClass(item.id === company.id)}
                  >
                    {item.name}
                    <span className="mt-0.5 block text-xs font-normal">{tx(item.summary)}</span>
                  </button>
                ))}
              </div>

              {route ? (
                <>
                  <p className="mt-5 text-sm font-semibold text-foreground">
                    {tx("Elige tu viaje")}
                  </p>
                  <div
                    className="mt-2 grid gap-2 sm:grid-cols-2"
                    role="group"
                    aria-label={tx("Elige tu viaje")}
                  >
                    {company.routes.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={item.id === route.id}
                        onClick={() => setRouteId(item.id)}
                        className={cn(
                          optionClass(item.id === route.id),
                          "flex items-center justify-center gap-2",
                        )}
                      >
                        {item.from}
                        <ArrowRight className="size-4 shrink-0" aria-label={tx("a")} />
                        {item.to}
                      </button>
                    ))}
                  </div>

                  <p className="mt-5 text-sm font-semibold text-foreground">{tx("Elige tu día")}</p>
                  <div
                    className="mt-2 grid grid-cols-3 gap-2"
                    role="group"
                    aria-label={tx("Elige tu día")}
                  >
                    {dayOptions.map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        aria-pressed={item.key === day}
                        onClick={() => setDay(item.key)}
                        className={optionClass(item.key === day)}
                      >
                        {tx(item.label)}
                      </button>
                    ))}
                  </div>

                  {route.boarding && (
                    <p className="mt-4 flex items-center gap-3 rounded-xl bg-primary/10 px-4 py-3 text-base text-foreground">
                      <MapPin className="size-6 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-sm">{tx("Sale desde")}</span>
                        <span className="block font-bold">{route.boarding}</span>
                      </span>
                    </p>
                  )}

                  <ul
                    className="mt-3 divide-y divide-border border-y border-border"
                    aria-live="polite"
                  >
                    {departures.map((item) => {
                      const missesStop = route.mustReach && !item.stops.includes(route.mustReach);
                      return (
                        <li key={item.time} className="flex items-center gap-4 py-3">
                          <span
                            className={cn(
                              "w-16 shrink-0 font-display text-xl font-extrabold tabular-nums",
                              missesStop ? "text-muted-foreground" : "text-primary",
                            )}
                          >
                            {item.time}
                          </span>
                          <span className="min-w-0 text-sm text-foreground">
                            {[route.from, ...item.stops].join(" · ")}
                            {missesStop && (
                              <span className="mt-0.5 block text-xs font-bold text-destructive">
                                {tx("No llega a")} {route.mustReach}
                              </span>
                            )}
                            {item.unconfirmed && (
                              <span className="mt-0.5 block text-xs font-bold text-destructive">
                                {tx("Hora por confirmar")}
                              </span>
                            )}
                          </span>
                        </li>
                      );
                    })}
                    {departures.length === 0 && (
                      <li className="py-4 text-sm font-semibold text-foreground">
                        {tx("Horario por confirmar")}
                      </li>
                    )}
                  </ul>
                  {note && (
                    <p className="mt-3 text-sm font-semibold text-destructive">{tx(note)}</p>
                  )}
                </>
              ) : (
                <>
                  {company.boardingPlaces?.map((item) => (
                    <p
                      key={item.town}
                      className="mt-4 flex items-center gap-3 rounded-xl bg-primary/10 px-4 py-3 text-base text-foreground"
                    >
                      <MapPin className="size-6 shrink-0 text-primary" aria-hidden="true" />
                      <span className="min-w-0">
                        <span className="block text-sm">
                          {tx("En")} {item.town} {tx("sale desde")}
                        </span>
                        <span className="block font-bold">{item.place}</span>
                      </span>
                    </p>
                  ))}
                  <p className="mt-5 text-sm leading-relaxed text-foreground/75">
                    {tx(
                      "Eme Bus publica sus salidas en su propia página. Busca ahí tu viaje para ver los horarios disponibles.",
                    )}
                  </p>
                </>
              )}

              {company.bookingUrl && (
                <>
                  <a
                    href={company.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackContact("website")}
                    className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground"
                  >
                    {tx("Ver horarios y pasajes")}
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                  <p className="mt-2 text-center text-xs text-muted-foreground">
                    {tx("Se abre en otra pestaña. Para volver a Infomar, ciérrala.")}
                  </p>
                </>
              )}

              {(company.phone || company.whatsapp) && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {company.phone && (
                    <a
                      href={`tel:${company.phone.replace(/\s/g, "")}`}
                      onClick={() => trackContact("call")}
                      className={contactClass}
                    >
                      <Phone className="size-4 text-primary" aria-hidden="true" />
                      {company.phone}
                    </a>
                  )}
                  {company.whatsapp && (
                    <a
                      href={`https://wa.me/${company.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContact("whatsapp")}
                      className={contactClass}
                    >
                      <MessageCircle className="size-4 text-primary" aria-hidden="true" />
                      WhatsApp
                    </a>
                  )}
                </div>
              )}

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                {tx("Actualizado el")} {busUpdated[lang]}.{" "}
                {tx(
                  "Los horarios pueden cambiar, sobre todo en festivos. Confirma con la línea antes de viajar.",
                )}
              </p>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
