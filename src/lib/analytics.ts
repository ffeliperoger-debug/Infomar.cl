import { useEffect } from "react";

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || "G-3XHY77817Q";
let queue: unknown[] | undefined;

export function trackEvent(name: string, parameters: Record<string, string>) {
  if (!queue) return;
  pushTag("event", name, parameters);
}

function pushTag(..._args: unknown[]) {
  queue?.push(arguments);
}

export function Analytics() {
  useEffect(() => {
    if (window.location.hostname !== "www.infomar.cl" && window.location.hostname !== "infomar.cl") return;
    if (!measurementId || !/^G-[A-Z0-9]+$/.test(measurementId) || queue) return;
    const browser = window as Window & { dataLayer?: unknown[] };
    queue = browser.dataLayer ??= [];
    pushTag("js", new Date());
    pushTag("config", measurementId, {
      page_location: window.location.origin + window.location.pathname,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  }, []);
  return null;
}
