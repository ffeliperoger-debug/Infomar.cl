import { useEffect, useState } from "react";
import type { LocationData } from "@/data/locations";
import { getUVLevel } from "@/lib/sun";
import { getChileTime, getDayTides, useTides } from "@/lib/tides";
import { useI18n } from "@/store/i18n";

function getMoonPhaseLabel(date: Date, lang: "ES" | "EN") {
  const phases = lang === "EN"
    ? ["New", "Waxing", "Waxing", "Waxing", "Full", "Waning", "Waning", "Waning"]
    : ["Nueva", "Creciente", "Creciente", "Creciente", "Llena", "Menguante", "Menguante", "Menguante"];

  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const synodicMonth = 29.530588853;
  const daysSince = (date.getTime() - knownNewMoon) / 86_400_000;
  const phase = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const index = Math.round((phase / synodicMonth) * 8) % 8;

  return phases[index];
}

function getDaysToFullMoon(date: Date) {
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const synodicMonth = 29.530588853;
  const daysSince = (date.getTime() - knownNewMoon) / 86_400_000;
  const age = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const daysToFull = (14.765 - age + synodicMonth) % synodicMonth;

  return Math.round(daysToFull);
}

export function DailyWeatherSummary({ location }: { location: LocationData }) {
  const { t, lang, tx } = useI18n();
  const [w, setW] = useState<{ apparent: number; wind: number; humidity: number; uv: number; sunrise: string; sunset: string } | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  const today = now ? getChileTime(now).slice(0, 10) : null;
  const tides = useTides(location, today);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setW(null);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=apparent_temperature,relative_humidity_2m,wind_speed_10m,uv_index&daily=sunrise,sunset&timezone=auto`;

    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        const locale = lang === "EN" ? "en-US" : "es-CL";
        setW({
          apparent: Math.round(d.current.apparent_temperature),
          wind: Math.round(d.current.wind_speed_10m),
          humidity: Math.round(d.current.relative_humidity_2m),
          uv: Math.round(d.current.uv_index ?? 0),
          sunrise: new Date(d.daily.sunrise[0]).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }),
          sunset: new Date(d.daily.sunset[0]).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }),
        });
      })
      .catch(() => {});
  }, [location.lat, location.lon, lang]);

  const moonPhase = now ? getMoonPhaseLabel(now, lang) : "--";
  const daysToFullMoon = now ? getDaysToFullMoon(now) : null;
  const tideValue = (high: boolean) =>
    tides === "loading" || !today ? "--" : (tides && getDayTides(tides, today, high)) || tx("No disponible");
  const rows = [
    { label: tx("Velocidad del viento"), value: w ? `${w.wind} km/h` : "--" },
    { label: t("hero.humidity"), value: w ? `${w.humidity}%` : "--" },
    { label: t("hero.uv"), value: w ? `${w.uv} · ${tx(getUVLevel(w.uv).label)}` : "--" },
    { label: t("hero.sunrise"), value: w ? w.sunrise : "--" },
    { label: t("hero.sunset"), value: w ? w.sunset : "--" },
    { label: t("hero.moon"), value: moonPhase, icon: getMoonSymbol(moonPhase) },
    { label: tx("Luna llena faltan"), value: daysToFullMoon !== null ? `${daysToFullMoon} ${lang === "EN" ? "days" : "días"}` : "--" },
    { label: tx("Marea alta"), value: tideValue(true) },
    { label: tx("Marea baja"), value: tideValue(false) },
  ];

  return (
    <div className="mb-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex min-h-12 items-center justify-between gap-3 border-b border-border/60 px-1 py-2 text-base text-foreground"
        >
          <span className="min-w-0">{row.label}</span>
          <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-base font-semibold text-primary tabular-nums">
            {"icon" in row && row.icon && <span className="text-sm leading-none">{row.icon}</span>}
            {row.value}
          </span>
        </div>
      ))}
    </div>
  );
}

function getMoonSymbol(phase: string) {
  const normalized = phase.toLowerCase();
  if (normalized.includes("nueva") || normalized.includes("new")) return "●";
  if (normalized.includes("creciente") || normalized.includes("waxing")) return "◐";
  if (normalized.includes("llena") || normalized.includes("full")) return "○";
  if (normalized.includes("menguante") || normalized.includes("waning")) return "◑";
  return "○";
}
