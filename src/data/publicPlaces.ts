import { Ambulance, Banknote, HandCoins, HeartPulse, Hospital, Landmark, Pill, Plane, Stethoscope, TrainFront, type LucideIcon } from "lucide-react";
import type { LocationKey } from "./locations";
import type { Place } from "./places";

interface PublicPlace extends Omit<Place, "category" | "images"> {
  icon: LucideIcon;
  color: string;
  images?: string[];
  /** Si se indica, el dato solo vale para estas localidades. */
  locations?: LocationKey[];
}

/** Sucursal de BancoEstado, con los datos de su lista oficial de la red de atención (2027-01-01). */
const bankBranch = (location: LocationKey, town: string, address: string, map: string, nearest?: string): PublicPlace => ({
  id: `banco-estado-${location}`,
  name: `BancoEstado ${town}`,
  icon: Landmark,
  color: "from-orange-500 to-orange-700",
  nearest,
  description: "Sucursal de BancoEstado para trámites y atención en caja.",
  hours: "Lunes a viernes, 09:00 a 14:00",
  address: `${address}, ${town}`,
  facebook: "https://www.facebook.com/BancoEstado",
  instagram: "https://www.instagram.com/bancoestado",
  website: "https://www.bancoestado.cl/",
  mapsQuery: encodeURIComponent(map),
  locations: [location],
});

const atms = (location: LocationKey, description: string, spots: PublicPlace["spots"]): PublicPlace => ({
  id: `cajeros-${location}`,
  name: "Cajeros BancoEstado",
  icon: Banknote,
  color: "from-green-600 to-emerald-800",
  description,
  hours: "",
  address: "",
  mapsQuery: "",
  locations: [location],
  spots,
});

/**
 * Servicios públicos con datos reales, según el nombre con que aparecen en la lista.
 * Si el dato cambia según la localidad, va una ficha por cada una.
 */
const publicPlaces: Record<string, PublicPlace | PublicPlace[]> = {
  "Banco Estado": [
    bankBranch("cobquecura", "Quirihue", "Esmeralda 670", "-36.28285,-72.540112", "En Cobquecura no hay sucursal. Esta es la más cercana: queda en Quirihue, a 35 km, unos 40 minutos en auto."),
    bankBranch("curanipe", "Curanipe", "Padre Samuel Jofré 415", "-35.84499,-72.63628"),
    bankBranch("pichilemu", "Pichilemu", "Av. Daniel Ortúzar 235", "-34.389092,-72.001633"),
    bankBranch("maitencillo", "Puchuncaví", "Av. Bernardo O'Higgins 56", "-32.725392,-71.415624", "En Maitencillo no hay sucursal. Esta es la más cercana: queda en Puchuncaví, a 13 km, unos 15 minutos en auto."),
  ],
  // Cobquecura: dato local confirmado por Infomar. Las otras: cantidad de cajeros por sucursal, según BancoEstado.
  "Cajeros Redbanc": [
    atms("cobquecura", "Cobquecura tiene dos cajeros automáticos de BancoEstado.", [
      { address: "Independencia 684", locality: "Cobquecura", map: "-36.133090,-72.796505" },
      { address: "Al lado de la municipalidad", locality: "Independencia 300, Cobquecura", map: "-36.131547,-72.792410" },
    ]),
    atms("pichilemu", "La sucursal de BancoEstado tiene tres cajeros automáticos.", [
      { address: "Av. Daniel Ortúzar 235", locality: "Pichilemu", map: "-34.389092,-72.001633" },
    ]),
    atms("maitencillo", "La sucursal de BancoEstado en Puchuncaví, a 13 km, tiene dos cajeros automáticos.", [
      { address: "Av. Bernardo O'Higgins 56", locality: "Puchuncaví", map: "-32.725392,-71.415624" },
    ]),
  ],
  // Fuentes: registro del Ministerio de Salud y Facebook del hospital (teléfono), Superintendencia de Salud
  // (dirección) e ISL (horario de urgencia). Revisado el 2027-01-01.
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
    phone: "+56 42 258 6020",
    facebook: "https://www.facebook.com/hospitalquirihue/",
    instagram: "https://www.instagram.com/hospitalquirihue/",
    website: "https://hospitaldequirihue.cl/",
    mapsQuery: encodeURIComponent("Hospital de Quirihue, Arturo Prat 145, Quirihue"),
    locations: ["cobquecura"],
  },
  // Fuentes: registro de establecimientos del Ministerio de Salud del 2026-12-29 (datos.gob.cl) para direcciones
  // y urgencia; Servicio de Salud Ñuble para el teléfono del CESFAM y la vacunación de Buchupureo.
  "CESFAM": {
    id: "cesfam-cobquecura",
    name: "CESFAM Cobquecura",
    icon: Stethoscope,
    color: "from-teal-500 to-cyan-700",
    description: "Centro de Salud Familiar de la comuna. Llama antes para pedir hora o preguntar por la atención.",
    hours: "Consulta el horario por teléfono",
    address: "Chacabuco 473, Cobquecura",
    phone: "+56 42 258 5414",
    mapsQuery: encodeURIComponent("CESFAM Cobquecura, Chacabuco 473, Cobquecura"),
    locations: ["cobquecura"],
  },
  "SAPU · Urgencia": {
    id: "urgencia-cobquecura",
    name: "Urgencia de Cobquecura",
    icon: Ambulance,
    color: "from-orange-500 to-red-600",
    description: "Servicio de urgencia de la comuna, en el mismo lugar que el CESFAM. Si es grave, llama a la ambulancia: 131.",
    hours: "Consulta el horario por teléfono",
    address: "Chacabuco 473, Cobquecura",
    phone: "+56 42 258 5416",
    mapsQuery: encodeURIComponent("CESFAM Cobquecura, Chacabuco 473, Cobquecura"),
    locations: ["cobquecura"],
  },
  "Posta de Buchupureo": {
    id: "posta-buchupureo",
    name: "Posta de Buchupureo",
    icon: HeartPulse,
    color: "from-emerald-500 to-green-700",
    description: "Posta de salud rural que depende del CESFAM Cobquecura. El teléfono es el del CESFAM. No tiene urgencia.",
    hours: "Vacunación: lunes a viernes, 08:00 a 16:30",
    address: "Buchupureo, Cobquecura",
    phone: "+56 42 258 5414",
    mapsQuery: "-36.075024,-72.779069",
    locations: ["cobquecura"],
  },
  "Posta de Colmuyao": {
    id: "posta-colmuyao",
    name: "Posta de Colmuyao",
    icon: HeartPulse,
    color: "from-emerald-500 to-green-700",
    description: "Posta de salud rural de la comuna. Pregunta por los días de atención en el CESFAM Cobquecura: el teléfono es de ahí. No tiene urgencia.",
    hours: "Consulta el horario por teléfono",
    address: "Colmuyao, Cobquecura",
    phone: "+56 42 258 5414",
    mapsQuery: "-36.27194,-72.80032",
    locations: ["cobquecura"],
  },
  // Fuente: lista oficial de la red de atención de BancoEstado, 2027-01-01. Quedaron fuera El Rosal km 30 y San José
  // (Camino al Molino) porque su punto en el mapa no calza con la dirección.
  "Caja vecina": {
    id: "caja-vecina-cobquecura",
    name: "Caja Vecina BancoEstado",
    icon: HandCoins,
    color: "from-orange-500 to-amber-600",
    description: "Locales de la comuna donde puedes sacar y depositar plata, y pagar cuentas.",
    hours: "Depende del horario de cada local",
    address: "",
    mapsQuery: "",
    locations: ["cobquecura"],
    spots: [
      { address: "Independencia 350", locality: "Cobquecura", map: "Independencia 350, Cobquecura" },
      { address: "Independencia 598", locality: "Cobquecura", map: "-36.132609,-72.795162" },
      { address: "Independencia 678", locality: "Cobquecura", map: "-36.132844,-72.795949" },
      { address: "Chacabuco 773", locality: "Cobquecura", map: "-36.134422,-72.795659" },
      { address: "Isabel Riquelme 515", locality: "Cobquecura", map: "-36.133315,-72.795100" },
      { address: "Rehue 607", locality: "Cobquecura", map: "-36.134813,-72.796153" },
      { address: "Mariano Latorre 565", locality: "Cobquecura", map: "-36.131687,-72.791057" },
      { address: "Pasaje El Laurel 445", locality: "Cobquecura", map: "-36.128860,-72.781300" },
      { address: "Camino al Molino, frente a Villa El Bosque", locality: "Cobquecura", map: "-36.128417,-72.782205" },
      { address: "Calle Colo Colo", locality: "Buchupureo", map: "-36.073428,-72.775228" },
      { address: "Calle Carlos Condell", locality: "Buchupureo", map: "-36.073370,-72.778030" },
      { address: "Población 18 de Septiembre", locality: "Buchupureo", map: "-36.071649,-72.778851" },
      { address: "Pullay Alto", locality: "Buchupureo", map: "-36.045833,-72.773180" },
      { address: "Sector Taucú", locality: "Taucú", map: "-36.171582,-72.808168" },
      { address: "Sector Colmuyao", locality: "Colmuyao", map: "-36.267694,-72.803151" },
    ],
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
    phone: "600 600 9292",
    facebook: "https://www.facebook.com/Metrostgo/",
    instagram: "https://www.instagram.com/metrodesantiago/",
    hours: "",
    address: "",
    website: "https://www.metro.cl/el-viaje/plano-de-red",
    websiteLabel: "Ver el plano",
    mapsQuery: "",
  },
};

export function getPublicPlace(name: string, location: LocationKey): Omit<Place, "category"> | undefined {
  const found = [publicPlaces[name] ?? []].flat().find((item) => !item.locations || item.locations.includes(location));
  if (!found) return undefined;
  const { locations: _locations, ...place } = found;
  return { ...place, images: place.images ?? [] };
}
