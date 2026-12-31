import { useEffect, useState } from "react";
import type { LocationData } from "@/data/locations";

export interface Tide {
  /** Hora local de Chile, como 2026-12-31T05:18. */
  at: string;
  high: boolean;
}

const minute = 60_000;
/** Convierte una hora local a un número, para sumar y comparar horas de Chile sin importar dónde esté el teléfono. */
const toNumber = (local: string) => Date.parse(`${local}Z`);
const toLocal = (value: number) => new Date(value).toISOString().slice(0, 16);

/** Fecha y hora actual en Chile, como 2026-12-31T05:18. */
export const getChileTime = (date: Date) => date.toLocaleString("sv-SE", { timeZone: "America/Santiago" }).slice(0, 16).replace(" ", "T");

/** Mareas altas y bajas según el nivel del mar previsto hora a hora; la hora exacta se estima con los tres puntos más cercanos. */
export function getTides(times: string[], levels: (number | null)[]): Tide[] {
  const tides: Tide[] = [];
  for (let i = 1; i < levels.length - 1; i++) {
    const [before, level, after] = [levels[i - 1], levels[i], levels[i + 1]];
    if (before === null || level === null || after === null) continue;
    const high = level >= before && level > after;
    const low = level <= before && level < after;
    if (!high && !low) continue;
    const offset = (before - after) / (2 * (before - 2 * level + after));
    tides.push({ at: toLocal(toNumber(times[i]) + Math.round(offset * 60) * minute), high });
  }
  return tides;
}

/** Horas de un día, como "05:18 / 18:23". */
export const getDayTides = (tides: Tide[], day: string, high: boolean) =>
  tides.filter((tide) => tide.high === high && tide.at.startsWith(day)).map((tide) => tide.at.slice(11)).join(" / ");

/** Próxima marea y minutos que faltan. */
export function getNextTide(tides: Tide[], now: string) {
  const next = tides.find((tide) => toNumber(tide.at) > toNumber(now));
  return next ? { ...next, minutes: Math.round((toNumber(next.at) - toNumber(now)) / minute) } : null;
}

/** Mareas de la localidad; null si no se pudieron consultar. */
export function useTides(location: LocationData, day: string | null) {
  const [tides, setTides] = useState<Tide[] | "loading" | null>("loading");

  useEffect(() => {
    if (!day) return;
    let current = true;
    setTides("loading");
    fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${location.lat}&longitude=${location.lon}&hourly=sea_level_height_msl&timezone=America%2FSantiago&past_days=1&forecast_days=3&cell_selection=sea`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => (data ? getTides(data.hourly.time, data.hourly.sea_level_height_msl) : []))
      .catch(() => [])
      .then((result) => { if (current) setTides(result.length ? result : null); });
    return () => { current = false; };
  }, [location.lat, location.lon, day]);

  return tides;
}
