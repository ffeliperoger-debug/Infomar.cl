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
  return <LocationCarousel key={location.key} location={location} />;
}

function LocationCarousel({ location }: { location: ReturnType<typeof useLocation>["location"] }) {
  const { t: tt, tx } = useI18n();
  const slides = location.photos;
  const [i, setI] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setTimeout(() => setI((p) => (p + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [i, slides.length]);

  return (
    <section className="hero-carousel-frame relative mx-auto mt-3 flex min-h-[280px] flex-col justify-end overflow-hidden rounded-[28px] shadow-elegant md:block md:min-h-[230px] md:max-h-[360px]">
      {slides.map((s, idx) => (
        <div
          key={idx}
          aria-hidden={i !== idx}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-[800ms] ease-in-out ${
            i === idx ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={s.src}
            alt={s.title}
            width={1920}
            height={1080}
            loading="eager"
            className={`h-full w-full object-cover ${i === idx ? "animate-kenburns" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>
      ))}

      <div className="relative z-10 container mx-auto flex flex-col items-start px-5 pb-10 pt-16 sm:px-6 md:pr-52 md:pt-5">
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

          <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight text-white text-balance sm:text-3xl md:text-4xl">
            {tx(slides[i].title)}
          </h1>
          <p className="mt-0.5 max-w-lg text-xs text-white sm:text-sm">
            {tx(slides[i].subtitle)}
          </p>

          <p className="mt-1 max-w-lg text-xs font-semibold text-white sm:text-sm">
            <span className="font-extrabold tracking-wider">INFOMAR</span>, {tt("hero.tagline")}
          </p>
        </div>
        <HeroWeatherBadge lat={location.lat} lon={location.lon} />
      </div>

      <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 md:left-auto md:right-8 md:translate-x-0">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setI(idx)}
            aria-label={`${slides[idx].title} (${idx + 1}/${slides.length})`}
            aria-pressed={i === idx}
            className="grid size-11 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-white" : "w-4 bg-white/60"}`} />
          </button>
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
    <div className="mt-2.5 flex w-fit max-w-full flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-black/45 px-3 py-2 text-white backdrop-blur-sm md:absolute md:right-4 md:top-4 md:mt-0 md:flex-col md:gap-1 md:px-4 md:py-3">
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-95">
        {t("hero.live")} · {date} · {time}
      </p>
      <div className="flex items-center gap-1.5">
        <WeatherIcon className="h-5 w-5 text-coral" />
        <span className="font-display text-lg font-extrabold leading-none tabular-nums md:text-3xl">
          {w ? w.temp : "--"}°
        </span>
      </div>
      <p className="text-xs font-semibold opacity-90">
        {w ? codeToLabel(w.weatherCode, t) : t("hero.loading")}
      </p>
    </div>
  );
}
