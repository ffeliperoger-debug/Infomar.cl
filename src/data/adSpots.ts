import { planForAd, type PlanKey } from "@/components/PlanPicker";
import { categoryGroups, type CategoryGroup } from "@/data/categoryGroups";

/** Va un aviso publicitario después de cada 3 categorías, y otro después de la última. */
const CATEGORIES_PER_AD = 3;

/** Avisos al final de la guía, después de la última categoría. */
const CLOSING_ADS = 3;

export interface AdSpot {
  /** Número del espacio, contado de arriba hacia abajo. */
  number: number;
  plan: PlanKey;
  /** Categoría que está justo antes. Los del final no tienen. */
  near?: CategoryGroup;
}

const betweenCategories: AdSpot[] = categoryGroups
  .filter((_, index) => (index + 1) % CATEGORIES_PER_AD === 0 || index === categoryGroups.length - 1)
  .map((near, index) => ({ number: index + 1, plan: planForAd(near.key), near }));

export const closingSpots: AdSpot[] = Array.from({ length: CLOSING_ADS }, (_, index) => ({
  number: betweenCategories.length + index + 1,
  plan: "entre-categorias",
}));

/** Todos los avisos grandes de una localidad, en el orden en que aparecen. */
export const adSpots: AdSpot[] = [...betweenCategories, ...closingSpots];

/** Dónde está el espacio, en palabras. */
export function spotPlace(spot: AdSpot, lang: string, tx: (text: string) => string) {
  if (!spot.near) return lang === "EN" ? "at the end of the guide" : "al final de la guía";
  return lang === "EN" ? `next to ${tx(spot.near.title)}` : `junto a ${spot.near.title}`;
}

const backgrounds = ["from-coral to-amber-500", "from-cyan-500 to-blue-700", "from-emerald-500 to-teal-700"];

/** Color del aviso. La ventana de compra usa el mismo, para que se reconozca el que se tocó. */
export const spotBackground = (spot: AdSpot) => backgrounds[(spot.number - 1) % backgrounds.length];
