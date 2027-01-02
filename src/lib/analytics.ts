import { createElement, useEffect, useState } from "react";

const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || "G-3XHY77817Q";
let queue: unknown[] | undefined;
const skipKey = "infomar-no-contar";

// Abrir /?nocontar=1 deja de contar las visitas de ese navegador; /?nocontar=0 vuelve a contarlas.
function readSkipChoice() {
  const choice = new URLSearchParams(window.location.search).get("nocontar");
  let skip = choice === "1";
  try {
    if (choice === "1") localStorage.setItem(skipKey, "1");
    if (choice === "0") localStorage.removeItem(skipKey);
    skip = localStorage.getItem(skipKey) === "1";
  } catch {
    // Sin almacenamiento, la elección solo vale para esta visita.
    return { skip, notice: choice === "1" ? "No se pudo guardar en este navegador." : "" };
  }
  const notice =
    choice === "1"
      ? "Listo. Tus visitas desde este navegador ya no se cuentan."
      : choice === "0"
        ? "Tus visitas desde este navegador se vuelven a contar."
        : "";
  return { skip, notice };
}

export function trackEvent(name: string, parameters: Record<string, string>) {
  if (!queue) return;
  pushTag("event", name, parameters);
}

function pushTag(..._args: unknown[]) {
  queue?.push(arguments);
}

export function Analytics() {
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const choice = readSkipChoice();
    setNotice(choice.notice);
    if (choice.skip) return;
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
  if (!notice) return null;
  return createElement(
    "div",
    {
      role: "status",
      className:
        "fixed inset-x-4 top-4 z-[100] mx-auto max-w-md rounded-xl border-2 border-primary bg-white p-4 text-center text-lg font-semibold text-slate-900 shadow-xl",
    },
    notice,
    createElement(
      "button",
      {
        type: "button",
        onClick: () => setNotice(""),
        className: "mt-3 block w-full rounded-lg bg-primary px-4 py-3 text-primary-foreground",
      },
      "Entendido",
    ),
  );
}
