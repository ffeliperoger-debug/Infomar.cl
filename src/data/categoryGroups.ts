import {
  Banknote, BedDouble, Briefcase, Bus, CalendarDays, CloudSun, Coffee, Compass, Dumbbell,
  GraduationCap, Handshake, HardHat, Home, Landmark, MapPinned, ShieldCheck, Stethoscope, Store, Trees,
  UtensilsCrossed, Warehouse, Waves, type LucideIcon,
} from "lucide-react";
import { busesByLocation } from "./buses";
import { getBusinesses } from "./businesses";
import { busTerminalService, getBusTerminals } from "./busTerminals";
import { categories, type Category, type CategoryItem, type CategoryKey } from "./categories";
import type { LocationData } from "./locations";
import { getPublicPlace } from "./publicPlaces";

interface GroupSection {
  /** Categoría de donde salen los servicios. */
  category: CategoryKey;
  /** Subtítulo; se muestra solo si el grupo tiene más de una sección. */
  title?: string;
  /** Servicios propios de la sección, en vez de los de la categoría. */
  items?: CategoryItem[];
  /** Rubros que reemplazan a los negocios de ejemplo; se conservan los que tienen enlace real. */
  trades?: string[];
  /** Deja solo los servicios que cumplen la condición. */
  filter?: (name: string) => boolean;
}

export interface CategoryGroup {
  key: string;
  title: string;
  icon: LucideIcon;
  accent: string;
  /** Información pública: sus servicios no se ofrecen a negocios. */
  publicInfo?: boolean;
  /** Datos de trabajo: publicar es gratis y no se ofrece como espacio pagado. */
  jobs?: boolean;
  /** Rubros donde se anotan muchos negocios: el ejemplo es un listado con esta cantidad. */
  exampleCount?: number;
  sections: GroupSection[];
}

const named = (...names: string[]) => (name: string) => names.includes(name);
const except = (...names: string[]) => (name: string) => !names.includes(name);

const hospitalNames = [
  "Hospital", "SAPU · Urgencia", "CESFAM", "CECOSF Pelluhue", "Posta de Buchupureo", "Posta de Colmuyao",
  "Posta de Chovellén", "Posta de Maitencillo", "Posta de Horcón",
];

const constructionNames = [
  "Empresas constructoras", "Arquitectos", "Ingenieros civiles", "Topógrafos",
  "Movimiento de tierra y áridos", "Excavaciones y retroexcavadora", "Demoliciones",
];

const tradeNames = [
  "Electricistas certificados SEC", "Gásfiter y plomería", "Maestros de construcción",
  "Albañiles y estucadores", "Carpinteros y mueblistas", "Pintores de casas",
  "Techumbres y hojalatería", "Soldadores y maestranza", "Cerrajerías 24h",
  "Vidrierías y aluminio", "Instaladores de cerámica", "Climatización y aire acondicionado",
  "Calefactores y estufas", "Paneles solares e instaladores", "Maestros pisos flotantes",
  "Tapicería y cortinas", "Riego y jardinería", "Poda y tala de árboles",
  "Limpieza de fosas sépticas", "Destape de alcantarillado",
];

const professionalNames = [
  "Abogados", "Contadores auditores", "Notarías y trámites", "Diseñadores gráficos",
  "Fotógrafos y video", "Imprentas y rotulación", "Profesores particulares",
];

/** Servicios públicos que están dentro de categorías con negocios. */
const publicNames = [
  ...hospitalNames, "Farmacia de turno", "Terminal de buses", "Aeropuerto de Santiago",
  "Aeropuerto de Concepción", "Directorio de aerolíneas", "Mapa Metro Santiago",
  "Colegios municipales", "Liceos técnicos", "Universidades", "Bibliotecas", "Senderismo",
];

/** Negocios que están dentro de categorías de información pública: también pagan su aviso. */
const paidNames = ["Gas a domicilio"];

const brokerName = "Corredores de propiedades";

/** Categorías de la página, en el orden en que se muestran. */
export const categoryGroups: CategoryGroup[] = [
  { key: "info-dia", publicInfo: true, title: "Información del día", icon: CloudSun, accent: "from-sky-400 to-cyan-500", sections: [{ category: "info-dia" }] },
  { key: "emergencias", publicInfo: true, title: "Números de emergencias", icon: ShieldCheck, accent: "from-emerald-500 to-teal-600", sections: [{ category: "seguridad" }] },
  {
    key: "salud", title: "Salud y farmacias", icon: Stethoscope, accent: "from-red-400 to-rose-600",
    sections: [
      { category: "servicios", title: "Hospital y urgencias", filter: named(...hospitalNames) },
      { category: "salud", title: "Farmacias", items: [{ name: "Farmacia de turno" }, { name: "Farmacias" }] },
      { category: "salud", title: "Atención de salud", filter: except("Consultorio CESFAM", "Veterinarias") },
      { category: "salud", title: "Veterinarias", filter: named("Veterinarias") },
    ],
  },
  { key: "transporte", title: "Transporte", icon: Bus, accent: "from-yellow-500 to-amber-600", sections: [{ category: "transporte" }] },
  { key: "restaurantes", exampleCount: 3, title: "Restaurantes y comida rápida", icon: UtensilsCrossed, accent: "from-orange-400 to-red-500", sections: [{ category: "restaurantes", trades: ["Restaurantes", "Comida rápida y delivery"] }] },
  { key: "cafeterias", title: "Cafeterías y pastelerías", icon: Coffee, accent: "from-amber-500 to-orange-700", sections: [{ category: "vida-nocturna", trades: ["Cafetería", "Pastelería", "Panadería", "Tostaduría de café"] }] },
  { key: "tiendas", title: "Supermercados y tiendas", icon: Store, accent: "from-fuchsia-500 to-purple-600", sections: [{ category: "tiendas", filter: except("Farmacias 24h") }] },
  { key: "hoteles", exampleCount: 3, title: "Hoteles y hostales", icon: BedDouble, accent: "from-rose-400 to-pink-500", sections: [{ category: "hospedajes", trades: ["Hotel", "Hostal", "Residencial", "Casa de huéspedes", "Camping", "Glamping y domos"] }] },
  {
    key: "cabanas", exampleCount: 3, title: "Cabañas por día", icon: Warehouse, accent: "from-lime-500 to-green-600",
    sections: [{ category: "arriendo-cabanas" }],
  },
  { key: "arriendo-ano", title: "Arriendo por año", icon: Home, accent: "from-cyan-500 to-blue-600", sections: [{ category: "arriendo-ano" }] },
  {
    key: "venta-propiedades", exampleCount: 3, title: "Venta de terrenos y casas", icon: MapPinned, accent: "from-amber-600 to-yellow-700",
    sections: [
      {
        category: "arriendo-ano",
        items: [
          { name: "Terrenos y parcelas" },
          { name: "Casas en venta" },
          { name: "Cabañas en venta" },
          { name: brokerName },
        ],
      },
    ],
  },
  { key: "eventos", title: "Eventos", icon: CalendarDays, accent: "from-violet-500 to-purple-700", sections: [{ category: "eventos", trades: ["Ferias y fiestas", "Música en vivo", "Campeonatos deportivos", "Exposiciones", "Talleres y charlas"] }] },
  { key: "turismo", title: "Turismo y paseos", icon: Compass, accent: "from-teal-400 to-emerald-600", sections: [{ category: "viajes" }] },
  { key: "naturaleza", publicInfo: true, title: "Naturaleza y parques", icon: Trees, accent: "from-green-400 to-lime-600", sections: [{ category: "naturaleza" }] },
  { key: "surf", title: "Surf", icon: Waves, accent: "from-cyan-500 to-blue-600", sections: [{ category: "surf", trades: ["Escuela de surf", "Arriendo de tablas", "Trajes de neopreno", "Reparación de tablas"] }] },
  { key: "deportes", title: "Deportes", icon: Dumbbell, accent: "from-indigo-500 to-violet-600", sections: [{ category: "deportes" }] },
  {
    key: "trabajo", jobs: true, title: "Datos de trabajo", icon: Handshake, accent: "from-blue-600 to-cyan-600",
    sections: [
      {
        category: "directorio-local",
        items: [
          { name: "Hoteles y turismo" },
          { name: "Cocina y restaurantes" },
          { name: "Construcción" },
          { name: "Ventas y comercio" },
          { name: "Pesca y campo" },
          { name: "Aseo y jardín" },
          { name: "Cuidado de personas" },
          { name: "Otros trabajos" },
        ],
      },
    ],
  },
  { key: "bancos", publicInfo: true, title: "Bancos y cajeros", icon: Banknote, accent: "from-green-500 to-emerald-700", sections: [{ category: "bancos" }] },
  {
    key: "construccion", title: "Construcción y maestros", icon: HardHat, accent: "from-orange-500 to-amber-700",
    sections: [
      { category: "directorio-local", title: "Construcción", filter: named(...constructionNames) },
      { category: "directorio-local", title: "Maestros y reparaciones", filter: named(...tradeNames) },
      { category: "servicios-hogar", title: "Servicios para el hogar" },
    ],
  },
  {
    key: "profesionales", title: "Servicios profesionales", icon: Briefcase, accent: "from-slate-500 to-slate-700",
    sections: [
      { category: "directorio-local", title: "Profesionales", filter: named(...professionalNames) },
      { category: "directorio-local", title: "Otros servicios", filter: except(...constructionNames, ...tradeNames, ...professionalNames, brokerName) },
    ],
  },
  { key: "educacion", title: "Educación", icon: GraduationCap, accent: "from-blue-400 to-indigo-500", sections: [{ category: "educacion" }] },
  { key: "directorio-local", publicInfo: true, title: "Directorio local", icon: Landmark, accent: "from-blue-500 to-indigo-600", sections: [{ category: "servicios", filter: except(...hospitalNames) }] },
];

/** Marca los servicios que todavía no tienen datos reales, para no mostrar información inventada. */
function withStatus(item: CategoryItem, group: CategoryGroup, location: LocationData): CategoryItem {
  // Sin horarios cargados para la localidad, no se abre la herramienta de buses.
  if (item.action === "bus-schedule" && !busesByLocation[location.key]?.length) return { ...item, status: "soon" };
  if (item.name === busTerminalService) return { ...item, businesses: getBusTerminals(location.key) };
  const publicPlace = getPublicPlace(item.name, location.key);
  const businesses = publicPlace ? [] : getBusinesses(item.name, location.key);
  if (businesses.length) return { ...item, businesses };
  const hasRealData = item.url || item.action || item.meta || item.name === "Municipalidad" || publicPlace;
  if (hasRealData) return item;
  const isPublic = (group.publicInfo && !paidNames.includes(item.name)) || publicNames.includes(item.name);
  if (isPublic) return { ...item, status: "soon" };
  return { ...item, status: "available", exampleCount: group.exampleCount };
}

/** Secciones de un grupo con los datos de la localidad y sin servicios repetidos. */
export function getGroupSections(group: CategoryGroup, location: LocationData): Category[] {
  const seen = new Set<string>();

  return group.sections.flatMap((section) => {
    const category = categories.find((item) => item.key === section.category);
    if (!category) return [];

    const base = section.items ?? location.categoryOverrides[category.key] ?? category.items;
    const source = section.trades
      ? [...base.filter((item) => item.url), ...section.trades.map((name): CategoryItem => ({ name }))]
      : base;
    const items = source.filter((item) => {
      if (item.locations && !item.locations.includes(location.key)) return false;
      if (section.filter && !section.filter(item.name)) return false;
      if (seen.has(item.name)) return false;
      seen.add(item.name);
      return true;
    }).map((item) => withStatus(item, group, location));

    return items.length ? [{ ...category, title: section.title ?? group.title, items }] : [];
  });
}
