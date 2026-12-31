import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Waves } from "lucide-react";
import type { LocationData } from "@/data/locations";
import { getUVLevel } from "@/lib/sun";
import { getChileTime, getDayTides, getNextTide, useTides } from "@/lib/tides";
import { useI18n } from "@/store/i18n";

/** Cómo está el mar en este momento, explicado en palabras simples. */
export function SeaNow({ location, onOpenUV }: { location: LocationData; onOpenUV: () => void }) {
  const { lang, tx } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const [now, setNow] = useState(() => getChileTime(new Date()));
  const [weather, setWeather] = useState<{ wind: number; uv: number } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const day = now.slice(0, 10);
  const tides = useTides(location, day);

  useEffect(() => {
    const timer = setInterval(() => setNow(getChileTime(new Date())), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let current = true;
    setWeather(null);
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=wind_speed_10m,uv_index&timezone=auto`)
      .then((response) => response.json())
      .then((data) => {
        if (current) setWeather({ wind: Math.round(data.current.wind_speed_10m), uv: Math.round(data.current.uv_index) });
      })
      .catch(() => {});
    return () => { current = false; };
  }, [location.lat, location.lon]);

  const next = Array.isArray(tides) ? getNextTide(tides, now) : null;
  const hours = next ? Math.floor(next.minutes / 60) : 0;
  const wait = next && `${hours ? `${hours} h ` : ""}${next.minutes % 60} min`;
  const tideText = (high: boolean) =>
    tides === "loading" ? "--" : (tides && getDayTides(tides, day, high)) || l("No disponible", "Not available");
  const cards = [
    { key: "alta", label: l("Marea alta", "High tide"), value: tideText(true), hint: l("El mar llega a lo más alto y queda menos playa.", "The sea is at its highest and there is less beach.") },
    { key: "baja", label: l("Marea baja", "Low tide"), value: tideText(false), hint: l("El mar se recoge y queda más playa.", "The sea pulls back and there is more beach.") },
    { key: "viento", label: l("Viento", "Wind"), value: weather ? `${weather.wind} km/h` : "--", hint: l("Con más viento, el mar se pone más agitado.", "More wind makes the sea rougher.") },
  ];
  const Arrow = next?.high ? ArrowUp : ArrowDown;

  return (
    <section data-sea-now className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4">
      <h3 className="flex items-center gap-2 text-base font-bold text-primary">
        <Waves className="size-5" aria-hidden="true" />
        {l("El mar ahora", "The sea now")}
      </h3>
      {next ? (
        <>
          <p className="mt-1 flex items-center gap-2 font-display text-2xl font-extrabold text-foreground">
            <Arrow className="size-6 shrink-0 text-primary" aria-hidden="true" />
            {next.high ? l("Está subiendo", "It's rising") : l("Está bajando", "It's going down")}
          </p>
          <p className="mt-1 text-base text-foreground">
            {next.high ? l("Marea alta a las", "High tide at") : l("Marea baja a las", "Low tide at")} <strong>{next.at.slice(11)}</strong>, {l("en", "in")} {wait}
          </p>
        </>
      ) : (
        <p className="mt-1 text-base text-foreground">
          {tides === "loading" ? l("Consultando las mareas…", "Checking the tides…") : l("Mareas no disponibles por ahora. Revisa las páginas de abajo.", "Tides not available right now. Check the pages below.")}
        </p>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2">
        {cards.map((card) => (
          <button
            key={card.key}
            type="button"
            aria-pressed={selected === card.key}
            onClick={() => setSelected(selected === card.key ? null : card.key)}
            className={`min-h-20 rounded-xl border bg-card p-3 text-left ${selected === card.key ? "border-primary ring-1 ring-primary" : "border-border"}`}
          >
            <span className="block text-sm text-muted-foreground">{card.label}</span>
            <span className="mt-0.5 block text-base font-bold tabular-nums text-foreground">{card.value}</span>
          </button>
        ))}
        <button type="button" onClick={onOpenUV} className="min-h-20 rounded-xl border border-border bg-card p-3 text-left">
          <span className="block text-sm text-muted-foreground">{l("Sol (UV)", "Sun (UV)")}</span>
          <span className="mt-0.5 block text-base font-bold tabular-nums text-foreground">
            {weather ? `${weather.uv} · ${tx(getUVLevel(weather.uv).label)}` : "--"}
          </span>
          <span className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-primary">
            {l("Ver el día", "See the day")}
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </button>
      </div>
      <p aria-live="polite" className="mt-3 min-h-12 text-base text-foreground">
        {cards.find((card) => card.key === selected)?.hint ?? l("Toca un dato para saber qué significa.", "Tap a figure to see what it means.")}
      </p>
      <p className="text-sm text-muted-foreground">
        {l("Horas aproximadas. Antes de salir al mar, revisa los avisos de la Armada.", "Approximate times. Before heading out to sea, check the Navy's warnings.")}
      </p>
    </section>
  );
}
