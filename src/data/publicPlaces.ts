import { Hospital, Pill, Plane, TrainFront, type LucideIcon } from "lucide-react";
import type { LocationKey } from "./locations";
import type { Place } from "./places";

interface PublicPlace extends Omit<Place, "category" | "images"> {
  icon: LucideIcon;
  color: string;
  images?: string[];
  /** Si se indica, el dato solo vale para estas localidades. */
  locations?: LocationKey[];
}

/** Servicios públicos con datos reales, según el nombre con que aparecen en la lista. */
const publicPlaces: Record<string, PublicPlace> = {
  // Fuentes: Superintendencia de Salud (dirección y teléfono) e ISL (horario de urgencia). Revisado el 2027-01-01.
  "Hospital": {
    id: "hospital-quirihue",
    name: "Hospital de Quirihue",
    icon: Hospital,
    color: "from-red-500 to-rose-700",
    // Distancia por camino según OpenStreetMap: Quirihue 35 km; Chanco 62, Coelemu 66 y Cauquenes 83.
    nearest: "En Cobquecura no hay hospital. Este es el más cercano: queda en Quirihue, a 35 km, unos 40 minutos en auto.",
    description: "Hospital que atiende a Cobquecura, Ninhue y Quirihue. En una emergencia llama a la ambulancia: 131.",
    hours: "Urgencia: todos los días, las 24 horas",
    address: "Arturo Prat 145, Quirihue",
    phone: "+56 42 258 6021",
    whatsapp: "",
    mapsQuery: encodeURIComponent("Hospital de Quirihue, Arturo Prat 145, Quirihue"),
    locations: ["cobquecura"],
  },
  // Fuente: Ministerio de Salud.
  "Farmacia de turno": {
    id: "farmacia-de-turno",
    name: "Farmacia de turno",
    icon: Pill,
    color: "from-emerald-500 to-teal-700",
    description: "Busca por región y comuna la farmacia que está de turno hoy. También puedes preguntar por teléfono a Salud Responde.",
    hours: "Salud Responde atiende las 24 horas",
    address: "",
    phone: "600 360 7777",
    website: "https://seremienlinea.minsal.cl/asdigital/index.php?mfarmacias",
    websiteLabel: "Ver farmacias",
    whatsapp: "",
    mapsQuery: "",
  },
  // Fuente: aeropuertocarrielsur.cl. Revisado el 2027-01-01.
  "Aeropuerto de Concepción": {
    id: "aeropuerto-concepcion",
    name: "Aeropuerto Carriel Sur",
    icon: Plane,
    color: "from-sky-500 to-blue-700",
    description: "Aeropuerto de Concepción, ubicado en Talcahuano. En su página puedes ver las llegadas y salidas.",
    hours: "",
    address: "Av. Jorge Alessandri Rodríguez 5001, Talcahuano",
    phone: "+56 41 273 2002",
    website: "https://www.aeropuertocarrielsur.cl/",
    whatsapp: "",
    mapsQuery: encodeURIComponent("Aeropuerto Carriel Sur, Talcahuano"),
  },
  // Fuente: metro.cl. Fotos de Wikimedia Commons con licencia CC0 (TomasVial y Metrobolas).
  "Mapa Metro Santiago": {
    id: "metro-santiago",
    name: "Metro de Santiago",
    icon: TrainFront,
    color: "from-red-600 to-red-800",
    images: ["/places/metro/foto-1.jpg", "/places/metro/foto-2.jpg", "/places/metro/foto-3.jpg"],
    description: "Revisa el plano oficial con todas las líneas y estaciones del Metro.",
    hours: "",
    address: "",
    website: "https://www.metro.cl/el-viaje/plano-de-red",
    websiteLabel: "Ver el plano",
    whatsapp: "",
    mapsQuery: "",
  },
};

export function getPublicPlace(name: string, location: LocationKey): Omit<Place, "category"> | undefined {
  const found = publicPlaces[name];
  if (!found || (found.locations && !found.locations.includes(location))) return undefined;
  const { locations: _locations, ...place } = found;
  return { ...place, images: place.images ?? [] };
}
