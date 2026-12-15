import { useEffect, useState } from "react";
import { CloudFog, CloudRain, CloudSun, Cloudy, MapPin, Snowflake, Sun, Zap } from "lucide-react";

import { useLocation } from "@/store/location";
import { useI18n } from "@/store/i18n";

function getWeatherIcon(code?: number) {
  if (code === undefined) return Sun;
  if (code === 0) return Sun;
  if (code <= 3) return CloudSun;
  if (code <= 48) return CloudFog;
  if (code <= 67) return CloudRain;
  if (code <= 77) return Snowflake;
  if (code <= 82) return CloudRain;
  if (code <= 86) return Snowflake;
  if (code <= 99) return Zap;
  return Cloudy;
}

function codeToLabel(c: number, t: ReturnType<typeof useI18n>["t"]) {
  if (c === 0) return t("weather.clear");
  if (c <= 3) return t("weather.partly");
  if (c <= 48) return t("weather.fog");
  if (c <= 67) return t("weather.rain");
  if (c <= 77) return t("weather.snow");
  if (c <= 82) return t("weather.showers");
  return t("weather.storm");
}

export function HeroCarousel() {
  const { location } = useLocation();
  const { t: tt, tx } = useI18n();

  const slides = location.photos;
  const [i, setI] = useState(0);

  useEffect(() => {
    setI(0);
  }, [location.key]);

  useEffect(() => {
    const timer = setInterval(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero-carousel-frame relative mx-auto mt-3 min-h-[230px] max-h-[360px] overflow-hidden rounded-[28px] shadow-elegant">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={s.src}
            alt={s.title}
            width={1920}
            height={1080}
            loading={idx === 0 ? "eager" : "lazy"}
            className={`h-full w-full object-cover ${i === idx ? "animate-kenburns" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
      ))}

      <HeroWeatherBadge lat={location.lat} lon={location.lon} />

      <div className="relative z-10 container mx-auto flex h-full flex-col justify-start px-4 pt-3 sm:px-6 md:pt-5">
        <div key={`${location.key}-${i}`} className="max-w-2xl animate-fade-up [text-shadow:_0_2px_12px_rgb(0_0_0_/_0.55)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white sm:text-xs">
              <MapPin className="h-3 w-3" /> {tx(location.label)}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/70" />
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-coral" />
              {tx(slides[i].eyebrow)}
            </span>
          </div>

          <h1 className="mt-1 font-display text-xl font-extrabold leading-[1.05] text-white text-balance sm:text-3xl md:text-4xl">
            {tx(slides[i].title)}
          </h1>
          <p className="mt-0.5 max-w-lg text-xs text-white sm:text-sm">
            {tx(slides[i].subtitle)}
          </p>

          <p className="mt-1 max-w-lg text-xs font-semibold text-white sm:text-sm">
            <span className="font-extrabold tracking-wider">INFOMAR</span>, {tt("hero.tagline")}
          </p>
        </div>
      </div>

      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 md:left-auto md:right-8 md:translate-x-0">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Ir al slide ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === idx ? "w-10 bg-white" : "w-4 bg-white/40 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function HeroWeatherBadge({ lat, lon }: { lat: number; lon: number }) {
  const { t, lang } = useI18n();
  const [w, setW] = useState<{ temp: number; weatherCode: number } | null>(null);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setW(null);
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&timezone=auto`;

    fetch(url)
      .then((r) => r.json())
      .then((d) => {
        setW({
          temp: Math.round(d.current.temperature_2m),
          weatherCode: d.current.weather_code,
        });
      })
      .catch(() => {});
  }, [lat, lon]);

  const locale = lang === "EN" ? "en-US" : "es-CL";
  const time = now ? now.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" }) : "--:--";
  const date = now ? now.toLocaleDateString(locale, { day: "2-digit", month: "short" }) : "--";
  const WeatherIcon = getWeatherIcon(w?.weatherCode);

  return (
    <div className="absolute right-4 top-4 z-20 min-w-[170px] rounded-2xl bg-black/22 px-4 py-3 text-center text-white backdrop-blur-sm [text-shadow:_0_1px_6px_rgb(0_0_0_/_0.65)]">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-95">
        {t("hero.live")} · {date} · {time}
      </p>
      <div className="mt-1.5 flex items-center justify-center gap-2">
        <WeatherIcon className="h-5 w-5 text-coral" />
        <span className="font-display text-3xl font-extrabold leading-none tabular-nums">
          {w ? w.temp : "--"}°
        </span>
      </div>
      <p className="mt-1 text-xs font-semibold opacity-90">
        {w ? codeToLabel(w.weatherCode, t) : t("hero.loading")}
      </p>
    </div>
  );
}
