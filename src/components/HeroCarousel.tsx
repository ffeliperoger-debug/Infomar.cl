import { useEffect, useRef, useState } from "react";
import { CloudFog, CloudRain, CloudSun, Cloudy, MapPin, Pause, Play, Snowflake, Sun, Zap } from "lucide-react";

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
  const [{ i, previous, direction }, setSlide] = useState({ i: 0, previous: -1, direction: 1 });
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setTimeout(() => setSlide({ i: (i + 1) % slides.length, previous: i, direction: 1 }), 6000);
    return () => clearTimeout(timer);
  }, [i, paused, slides.length]);

  return (
    <>
    <section
      className="hero-carousel-frame relative mx-auto mt-3 min-h-[280px] overflow-hidden rounded-[28px] shadow-elegant md:min-h-[230px] md:max-h-[360px]"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
      }}
      onTouchCancel={() => { touchStart.current = null; }}
      onTouchEnd={(event) => {
        const start = touchStart.current;
        touchStart.current = null;
        if (!start || slides.length < 2) return;
        const touch = event.changedTouches[0];
        const dx = touch.clientX - start.x;
        const dy = touch.clientY - start.y;
        if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
        const step = dx < 0 ? 1 : -1;
        setSlide({ i: (i + step + slides.length) % slides.length, previous: i, direction: step });
      }}
    >
      {slides.map((s, idx) => (
        <div
          key={`${idx}-${idx === i ? "active" : idx === previous ? "outgoing" : "idle"}`}
          aria-hidden={i !== idx}
          className={`pointer-events-none absolute inset-0 ${i === idx ? "z-[1]" : idx !== previous ? "invisible" : ""}`}
          style={previous < 0 ? undefined : {
            animationName: i === idx ? (direction > 0 ? "photo-enter-right" : "photo-enter-left")
              : previous === idx ? (direction > 0 ? "photo-exit-left" : "photo-exit-right") : undefined,
          }}
          data-hero-slide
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

      <div className="relative z-10 container mx-auto flex flex-col items-start px-5 pb-12 pt-4 sm:px-6 md:pt-5">
        <div className="w-full max-w-2xl [text-shadow:_0_2px_12px_rgb(0_0_0_/_0.55)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white sm:text-xs">
              <MapPin className="h-3 w-3" /> {tx(location.label)}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/70" />
            <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-coral" />
              {tx(slides[i].eyebrow)}
            </span>
            <HeroWeatherBadge lat={location.lat} lon={location.lon} />
          </div>

          <h1 className="mt-1 font-display text-lg font-extrabold leading-tight text-white text-balance sm:text-2xl md:text-3xl">
            {tx(slides[i].title)}
          </h1>
          <p className="mt-0.5 max-w-lg text-[11px] leading-snug text-white sm:text-xs">
            {tx(slides[i].subtitle)}
          </p>

          <p className="mt-1 max-w-lg text-[11px] font-medium leading-snug text-white sm:text-xs">
            <span className="font-extrabold tracking-wider">INFOMAR</span>, {tt("hero.tagline")}
          </p>
        </div>
      </div>

      {slides[i].credit && (
        <div className="absolute bottom-2 left-14 z-20 rounded bg-black/70 px-2 py-1 text-[10px] text-white">
          <a href={slides[i].credit.source} target="_blank" rel="noreferrer" className="underline">{slides[i].credit.author}</a>
          {" · "}
          <a href={slides[i].credit.license} target="_blank" rel="noreferrer" className="underline">{slides[i].credit.label}</a>
        </div>
      )}
      {slides.length > 1 && (
        <div className="absolute bottom-1 left-2 z-20 flex rounded-lg bg-black/60 text-white">
          <button type="button" className="grid size-11 place-items-center hover:bg-white/20" aria-label={tt(paused ? "carousel.play" : "carousel.pause")} title={tt(paused ? "carousel.play" : "carousel.pause")} onClick={() => setPaused((value) => !value)}>
            {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
          </button>
        </div>
      )}
      <div className="absolute bottom-0 right-2 z-20 hidden sm:flex md:right-8">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => { if (idx !== i) setSlide({ i: idx, previous: i, direction: idx > i ? 1 : -1 }); }}
            aria-label={`${tx(slides[idx].title)} (${idx + 1}/${slides.length})`}
            aria-pressed={i === idx}
            className="grid size-11 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-white" : "w-4 bg-white/60"}`} />
          </button>
        ))}
      </div>
    </section>
    </>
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
    <div className="flex min-w-0 max-w-full items-center gap-1.5 whitespace-nowrap text-white sm:gap-2">
      <p className="text-[10px] font-semibold uppercase leading-tight">
        {t("hero.live")} · {date} · {time}
      </p>
      <div className="flex items-center gap-1.5">
        <WeatherIcon className="size-3 text-coral" />
        <span className="font-display text-sm font-extrabold leading-none tabular-nums">
          {w ? w.temp : "--"}°
        </span>
      </div>
      <p className="min-w-0 truncate text-[10px] leading-tight text-white/90">
        {w ? codeToLabel(w.weatherCode, t) : t("hero.loading")}
      </p>
    </div>
  );
}
