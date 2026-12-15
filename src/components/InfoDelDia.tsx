import { useEffect, useState } from "react";
import { Sun, Wind, Droplets, Thermometer, Sunrise, Sunset, Waves, Eye } from "lucide-react";

interface Weather {
  temp: number;
  apparent: number;
  uv: number;
  wind: number;
  humidity: number;
  weatherCode: number;
  sunrise: string;
  sunset: string;
}

// Valparaíso default; APIs públicas sin key (Open-Meteo)
const LAT = -33.045;
const LON = -71.62;

function codeToLabel(c: number) {
  if (c === 0) return "Despejado";
  if (c <= 3) return "Parcialmente nublado";
  if (c <= 48) return "Niebla";
  if (c <= 67) return "Lluvia";
  if (c <= 77) return "Nieve";
  if (c <= 82) return "Chubascos";
  return "Tormenta";
}

export function InfoDelDia() {
  const [w, setW] = useState<Weather | null>(null);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,uv_index&daily=sunrise,sunset&timezone=auto`;
    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        setW({
          temp: Math.round(d.current.temperature_2m),
          apparent: Math.round(d.current.apparent_temperature),
          uv: Math.round(d.current.uv_index ?? 0),
          wind: Math.round(d.current.wind_speed_10m),
          humidity: Math.round(d.current.relative_humidity_2m),
          weatherCode: d.current.weather_code,
          sunrise: new Date(d.daily.sunrise[0]).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" }),
          sunset: new Date(d.daily.sunset[0]).toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" }),
        });
      })
      .catch(() => {});
  }, []);

  const time = now.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });

  return (
    <section id="info-dia" className="container mx-auto px-4 sm:px-6 mt-16 md:mt-24">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ocean-deep via-primary to-primary-glow text-primary-foreground shadow-elegant">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, white 0%, transparent 40%), radial-gradient(circle at 80% 70%, white 0%, transparent 35%)",
        }} />
        <div className="relative grid lg:grid-cols-[1.1fr_1fr] gap-8 p-8 md:p-12">
          <div>
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-semibold opacity-90">
              <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
              En vivo · Información del día
            </span>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold mt-3 tabular-nums">
              {time}
            </h2>
            <p className="capitalize text-lg opacity-85 mt-1">{date}</p>

            <div className="flex items-end gap-6 mt-8">
              <Sun className="w-16 h-16 text-coral drop-shadow-lg" />
              <div>
                <div className="font-display text-6xl font-extrabold tabular-nums">
                  {w ? w.temp : "--"}°
                </div>
                <div className="text-sm opacity-85 mt-1">
                  Sensación {w ? `${w.apparent}°` : "--"} · {w ? codeToLabel(w.weatherCode) : "Cargando..."}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Tile icon={Thermometer} label="Sensación" value={w ? `${w.apparent}°` : "--"} />
            <Tile icon={Eye} label="Radiación UV" value={w ? `${w.uv}` : "--"} hint={w ? uvLabel(w.uv) : ""} />
            <Tile icon={Wind} label="Viento" value={w ? `${w.wind}` : "--"} hint="km/h" />
            <Tile icon={Droplets} label="Humedad" value={w ? `${w.humidity}%` : "--"} />
            <Tile icon={Waves} label="Estado del mar" value="Moderado" hint="Olas 1.5 m" />
            <Tile icon={Sunrise} label="Amanecer" value={w?.sunrise ?? "--"} />
            <Tile icon={Sunset} label="Atardecer" value={w?.sunset ?? "--"} />
            <Tile icon={Sun} label="Pronóstico" value="Soleado" hint="Próximas 6h" />
          </div>
        </div>
      </div>
    </section>
  );
}

function uvLabel(uv: number) {
  if (uv < 3) return "Bajo";
  if (uv < 6) return "Moderado";
  if (uv < 8) return "Alto";
  if (uv < 11) return "Muy alto";
  return "Extremo";
}

function Tile({ icon: Icon, label, value, hint }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wider opacity-85 font-semibold">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <div className="mt-2 font-display text-2xl font-bold tabular-nums">{value}</div>
      {hint && <div className="text-xs opacity-75 mt-0.5">{hint}</div>}
    </div>
  );
}
