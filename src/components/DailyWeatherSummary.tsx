import { useEffect, useState } from "react";
import type { LocationData } from "@/data/locations";
import { useI18n } from "@/store/i18n";

function getUVRisk(uv: number) {
  if (uv < 3) return "Bajo";
  if (uv < 6) return "Moderado";
  if (uv < 8) return "Alto";
  if (uv < 11) return "Muy alto";
  return "Extremo";
}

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
  const tideTimes = getTideTimes(location.key);
  const rows = [
    { label: tx("Velocidad del viento"), value: w ? `${w.wind} km/h` : "--" },
    { label: t("hero.humidity"), value: w ? `${w.humidity}%` : "--" },
    { label: t("hero.uv"), value: w ? `${w.uv} · ${tx(getUVRisk(w.uv))}` : "--" },
    { label: t("hero.sunrise"), value: w ? w.sunrise : "--" },
    { label: t("hero.sunset"), value: w ? w.sunset : "--" },
    { label: t("hero.moon"), value: moonPhase, icon: getMoonSymbol(moonPhase) },
    { label: tx("Luna llena faltan"), value: daysToFullMoon !== null ? `${daysToFullMoon} ${lang === "EN" ? "days" : "días"}` : "--" },
    { label: tx("Marea alta"), value: tideTimes.high },
    { label: tx("Marea baja"), value: tideTimes.low },
  ];

  return (
    <div className="mb-2">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-center justify-between gap-2 border-b border-border/50 px-1 py-1.5 text-sm text-foreground/80"
        >
          <span className="truncate">{row.label}</span>
          <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary tabular-nums">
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

function getTideTimes(locationKey: LocationData["key"]) {
  if (locationKey === "termas-de-chillan") {
    return { high: "No aplica", low: "No aplica" };
  }

  const schedules: Record<string, { high: string; low: string }> = {
    cobquecura: { high: "06:40 / 18:55", low: "00:28 / 12:46" },
    pichilemu: { high: "06:05 / 18:28", low: "00:12 / 12:18" },
    maitencillo: { high: "06:18 / 18:41", low: "00:20 / 12:31" },
  };

  return schedules[locationKey] ?? { high: "--", low: "--" };
}
