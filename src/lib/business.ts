import { useEffect, useState } from "react";
import { categoryGroups } from "@/data/categoryGroups";
import { locationList } from "@/data/locations";

export const whatsappNumber = "56971742698";

/** Categorías en las que puede aparecer un negocio. */
export const businessGroups = categoryGroups.filter((group) => !group.publicInfo && !group.jobs);

export const whatsAppLink = (lines: string[]) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;

export function openWhatsApp(lines: string[]) {
  const url = whatsAppLink(lines);
  window.open(url, "_blank", "noopener,noreferrer");
  return url;
}

/** Rubro y localidad elegidos, partiendo por lo que la persona tocó en la página principal. */
export function useBusinessChoice() {
  const [trade, setTrade] = useState("");
  const [locationLabel, setLocationLabel] = useState("Cobquecura");
  const [wantsAd, setWantsAd] = useState(false);
  const [adKey, setAdKey] = useState("");
  const [isSuggestion, setIsSuggestion] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const group = businessGroups.find((item) => item.key === params.get("rubro"));
    const place = locationList.find((item) => item.key === params.get("localidad"));
    if (group) setTrade(group.title);
    if (place) setLocationLabel(place.label);
    setWantsAd(params.has("aviso"));
    setAdKey(params.get("aviso") ?? "");
    setIsSuggestion(params.has("sugerencia"));
  }, []);

  const adPlace = categoryGroups.find((item) => item.key === adKey)?.title ?? "";

  return { trade, setTrade, locationLabel, setLocationLabel, wantsAd, adKey, adPlace, isSuggestion, setIsSuggestion };
}

export interface BusinessDraft {
  nombre: string;
  negocio: string;
  descripcion: string;
  rubro: string;
}

const draftKey = "infomar-negocio";

/** Guarda lo escrito en este navegador, para no pedirlo de nuevo en la suscripción. */
export function saveBusinessDraft(draft: BusinessDraft) {
  try {
    sessionStorage.setItem(draftKey, JSON.stringify(draft));
  } catch {
    // Sin almacenamiento, la persona vuelve a escribir los datos.
  }
}

export function readBusinessDraft(): BusinessDraft | null {
  try {
    return JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
  } catch {
    return null;
  }
}

/** Línea del mensaje cuando el negocio no calza en ninguna categoría. */
export const newCategoryText = "No está en la lista. Necesito una categoría nueva para mi servicio";
