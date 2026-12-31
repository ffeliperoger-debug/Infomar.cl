import { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { LocationData } from "@/data/locations";
import { AlertTriangle, Sun, X } from "lucide-react";
import { getSunSpans, getUVLevel, uvLevels, type UVLevel } from "@/lib/sun";
import { useI18n } from "@/store/i18n";

interface Props {
  open: boolean;
  location: LocationData;
  onClose: () => void;
}

type UVHour = {
  time: string;
  value: number;
};

const formatHour = (hour: number) => `${String(hour).padStart(2, "0")}:00`;

export function UVIndexModal({ open, location, onClose }: Props) {
  const { lang, tx } = useI18n();
  const [hours, setHours] = useState<UVHour[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!open) return;

    setLoading(true);
    setError(false);
    setHours([]);

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&hourly=uv_index&forecast_days=1&timezone=auto`;

    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        const nextHours = (data.hourly?.time ?? []).map((time: string, index: number) => ({
          time,
          value: Math.round((data.hourly?.uv_index?.[index] ?? 0) * 10) / 10,
        }));

        setHours(nextHours);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [open, location.lat, location.lon]);

  const daylightHours = useMemo(() => {
    return hours.filter(({ time }) => {
      const hour = new Date(time).getHours();
      return hour >= 7 && hour <= 20;
    });
  }, [hours]);

  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const spans = getSunSpans(daylightHours.map(({ time, value }) => ({ hour: Number(time.slice(11, 13)), value })));
  const range = (from: number, to: number) => `${formatHour(from)} ${l("a", "to")} ${formatHour(to)}`;
  const hoursOf = (level: UVLevel) =>
    spans.filter((span) => span.level === level).map((span) => range(span.from, span.to)).join(l(" y ", " and "));
  const todayLevels = uvLevels.filter((level) => spans.some((span) => span.level === level)).reverse();
  const highest = todayLevels[0];

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden gap-0 rounded-3xl border-0 max-h-[86dvh] w-[calc(100%-1.5rem)] overflow-y-auto [&>button:last-child]:hidden">
        <button
          onClick={onClose}
          aria-label={tx("Cerrar")}
          className="absolute top-4 right-4 z-30 w-10 h-10 grid place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border hover:bg-background shadow-soft"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-card p-6 md:p-8 space-y-6">
          <div className="pr-12">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-primary">
              <Sun className="w-4 h-4" />
              {tx("Información del día")}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2 leading-tight text-foreground">
              {l("El sol hoy en", "The sun today in")} {tx(location.label)}
            </h2>
            <p className="mt-2 text-base text-foreground/75 leading-relaxed">
              {tx("El índice UV mide la intensidad de la radiación solar. Mientras más alto es el número, mayor es el riesgo para la piel y los ojos.")}
            </p>
          </div>

          {loading && (
            <div className="rounded-2xl border border-border bg-muted/40 p-5 text-sm text-muted-foreground">
              {tx("Cargando índice UV del día...")}
            </div>
          )}

          {error && (
            <div className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-sm">
              <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
              <p>{tx("No se pudo cargar el índice UV en este momento. Intenta nuevamente en unos minutos.")}</p>
            </div>
          )}

          {!loading && !error && spans.length > 0 && (
            <div data-sun>
              <p className="font-display text-xl font-bold leading-snug text-foreground">
                {highest !== uvLevels[0]
                  ? `${l("El sol pega más fuerte de", "The sun is strongest from")} ${hoursOf(highest)}`
                  : l("Hoy la radiación es baja todo el día", "UV radiation is low all day today")}
              </p>
              <div className="mt-4 flex overflow-hidden rounded-full" aria-hidden="true">
                {spans.map((span) => <span key={span.from} className={`h-4 ${span.level.color}`} style={{ flex: span.to - span.from }} />)}
              </div>
              <div className="mt-1 flex text-sm tabular-nums text-muted-foreground" aria-hidden="true">
                {spans.map((span) => <span key={span.from} style={{ flex: span.to - span.from }} className="min-w-0">{span.from}</span>)}
              </div>
              <ul className="mt-4 space-y-2">
                {todayLevels.map((level) => (
                  <li key={level.range} className={`rounded-2xl p-4 ${level.box}`}>
                    <div className="flex items-baseline justify-between gap-3 text-base font-bold">
                      <span>{tx(level.label)}</span>
                      <span className="shrink-0">UV {level.range}</span>
                    </div>
                    <p className="mt-1 text-base font-semibold tabular-nums">{hoursOf(level)}</p>
                    <p className="mt-1 text-base">{tx(level.text)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <details className="rounded-2xl border border-border p-4">
            <summary className="min-h-8 cursor-pointer text-base font-bold text-primary">{l("Ver hora por hora", "See hour by hour")}</summary>
            <div className="mt-4 space-y-6">
              {!loading && !error && daylightHours.length > 0 && (
                <div>
                  <h3 className="font-display font-bold text-sm text-foreground mb-3">{tx("Horarios de hoy")}</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {daylightHours.map((hour) => {
                      const level = getUVLevel(hour.value);
                      return (
                        <div key={hour.time} className="rounded-xl border border-border bg-background p-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-muted-foreground">
                              {new Date(hour.time).toLocaleTimeString(lang === "EN" ? "en-US" : "es-CL", { hour: "2-digit", minute: "2-digit" })}
                            </span>
                            <span className={`h-2.5 w-2.5 rounded-full ${level.color}`} />
                          </div>
                          <div className="mt-1 font-display text-xl font-extrabold text-foreground">UV {hour.value}</div>
                          <div className="text-xs text-muted-foreground">{tx(level.label)}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <h3 className="font-display font-bold text-sm text-foreground mb-3">{tx("Qué significa cada índice")}</h3>
                <div className="grid gap-2">
                  {uvLevels.map((level) => (
                    <div key={level.range} className="grid grid-cols-[72px_1fr] gap-3 rounded-xl border border-border bg-background p-3">
                      <div>
                        <span className={`inline-flex min-w-14 justify-center rounded-full px-2 py-1 text-xs font-bold text-white ${level.color}`}>
                          {level.range}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-sm text-foreground">{tx(level.label)}</p>
                        <p className="text-xs text-foreground/75 mt-0.5">{tx(level.text)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>
        </div>
      </DialogContent>
    </Dialog>
  );
}
