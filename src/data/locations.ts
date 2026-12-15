import type { CategoryItem, CategoryKey } from "./categories";

export type LocationKey = "cobquecura" | "termas-de-chillan" | "pichilemu" | "maitencillo";

export interface LocationData {
  key: LocationKey;
  label: string;
  region: string;
  lat: number;
  lon: number;
  tagline: string;
  photos: { src: string; eyebrow: string; title: string; subtitle: string }[];
  /** Override items for some categories per location */
  categoryOverrides: Partial<Record<CategoryKey, CategoryItem[]>>;
}

const commons = (file: string, width = 1600) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

const officialWeatherAlertsUrl = "https://www.meteochile.gob.cl/PortalDMC-web/servicios_meteorologicos/home_servicios_meteorologicos.xhtml";

const dailyInfoServices = (
  weatherUrl: string,
  weatherUrlEn: string | undefined,
  alertsUrl: string,
  alertsMeta: string,
): CategoryItem[] => [
  { name: "Tabla de mareas", action: "tide-options" },
  { name: "Pronóstico del tiempo", meta: "14 días", url: weatherUrl, urlEn: weatherUrlEn },
  { name: "Alertas meteorológicas", meta: alertsMeta, url: alertsUrl },
  { name: "Radiación UV del día", meta: "Horarios", action: "uv-index" },
  { name: "Fase lunar", meta: "Vista 3D", action: "moon-phase" },
];

const tideServices = {
  cobquecura: [
    { name: "Surf-Forecast", url: "https://es.surf-forecast.com/breaks/Buchupureo/forecasts/latest/six_day#forecast-table", urlEn: "https://www.surf-forecast.com/breaks/Buchupureo/forecasts/latest/six_day#forecast-table" },
    { name: "Windfinder", url: "https://es.windfinder.com/forecast/buchupureo_cobquecura", urlEn: "https://www.windfinder.com/forecast/buchupureo_cobquecura" },
    { name: "Meteored", url: "https://www.meteored.cl/tiempo-en_Cobquecura-America%2BSur-Chile-Biobio--1-17949.html", urlEn: "https://www.theweather.com/cobquecura.htm" },
    { name: "Tabla de mareas para pesca", url: "https://tides4fishing.com/cl/nuble/buchupureo" },
    { name: "Corrientes marinas", url: "https://www.windy.com/-Waves-waves?waves,-36.135,-72.790,10" },
  ],
  pichilemu: [
    { name: "Surf-Forecast", url: "https://es.surf-forecast.com/breaks/La-Puntilla-2/forecasts/latest/six_day#forecast-table", urlEn: "https://www.surf-forecast.com/breaks/Pichilemu/forecasts/latest/six_day#forecast-table" },
    { name: "Windfinder", url: "https://es.windfinder.com/forecast/pichilemu", urlEn: "https://www.windfinder.com/forecast/pichilemu" },
    { name: "Meteored", url: "https://www.meteored.cl/tiempo-en_Pichilemu-America%2BSur-Chile-Libertador%2BGeneral%2BBernardo%2BO%2BHiggins--1-18036.html", urlEn: "https://www.theweather.com/pichilemu.htm" },
    { name: "Tabla de mareas para pesca", url: "https://tablademareas.com/cl/ohiggins/pichilemu", urlEn: "https://tides4fishing.com/cl/ohiggins/pichilemu" },
    { name: "Corrientes marinas", url: "https://www.windy.com/-Waves-waves?waves,-34.390,-72.000,10" },
  ],
  maitencillo: [
    { name: "Surf-Forecast", url: "https://es.surf-forecast.com/breaks/Maitencillo/forecasts/latest/six_day#forecast-table", urlEn: "https://www.surf-forecast.com/breaks/Maitencillo/forecasts/latest/six_day#forecast-table" },
    { name: "Windfinder", url: "https://es.windfinder.com/forecast/maitencillo", urlEn: "https://www.windfinder.com/forecast/maitencillo" },
    { name: "Meteored", url: "https://www.meteored.cl/tiempo-en_Maitencillo-America%2BSur-Chile-Valparaiso--1-517359.html", urlEn: "https://www.theweather.com/maitencillo.htm" },
    { name: "Tabla de mareas para pesca", url: "https://es.tideschart.com/Chile/Valparaiso/Playa-Maitencillo/Fishing/", urlEn: "https://www.tideschart.com/Chile/Valparaiso/Playa-Maitencillo/Fishing/" },
    { name: "Corrientes marinas", url: "https://www.windy.com/-Waves-waves?waves,-32.650,-71.430,10" },
  ],
} satisfies Record<"cobquecura" | "pichilemu" | "maitencillo", CategoryItem[]>;

export const locations: Record<LocationKey, LocationData> = {
  cobquecura: {
    key: "cobquecura",
    label: "Cobquecura",
    region: "Ñuble · Costa",
    lat: -36.135,
    lon: -72.79,
    tagline: "Lobería, iglesia de piedra y playas extensas",
    photos: [
      { src: commons("Cobquecura - Leones marinos (2815318239).jpg"), eyebrow: "Naturaleza", title: "Cobquecura te recibe", subtitle: "Lobería y costa real frente al Pacífico" },
      { src: commons("Cobquecura - Bio Bio, Chile (2815864391).jpg"), eyebrow: "Costa", title: "Costa de Cobquecura", subtitle: "Playas extensas y paisaje abierto al mar" },
      { src: commons("Cobquecura - Iglesia de piedra (2815322991).jpg"), eyebrow: "Patrimonio", title: "Iglesia de Piedra", subtitle: "Formaciones costeras únicas de Cobquecura" },
      { src: commons("Letras Cobquecura.jpg"), eyebrow: "Pueblo", title: "Identidad local", subtitle: "Postal urbana del destino" },
      { src: commons("Vista de Cobquecura, Chile.jpg"), eyebrow: "Mirador", title: "Vista de Cobquecura", subtitle: "Paisaje real de la comuna" },
    ],
    categoryOverrides: {
      "info-dia": dailyInfoServices(
        "https://www.meteored.cl/tiempo-en_Cobquecura-America%2BSur-Chile-Biobio--1-17949.html",
        "https://www.theweather.com/cobquecura.htm",
        "https://www.meteochile.gob.cl/PortalDMC-web/?reg=16",
        "Ñuble DMC",
      ),
      hospedajes: [
        { name: "Hotel Arco de Piedra" },
        { name: "Cabañas Cobquecura" },
        { name: "Hostal La Lobería" },
      ],
      restaurantes: [
        { name: "La Caleta · Mariscos" },
        { name: "El Refugio del Pescador" },
        { name: "Café de la Plaza" },
      ],
      turismo: [
        { name: "Lobería · mirador" },
        { name: "Iglesia de piedra" },
        { name: "Playa Taucú" },
      ],
      surf: [
        { name: "Escuela de Surf Buchupureo" },
        { name: "Cobquecura Surf School" },
        { name: "Escuela de Surf Rinconada" },
        { name: "Escuela de Surf Taucú" },
      ],
      mareas: tideServices.cobquecura,
    },
  },
  "termas-de-chillan": {
    key: "termas-de-chillan",
    label: "Termas de Chillán",
    region: "Ñuble · Cordillera",
    lat: -36.905,
    lon: -71.405,
    tagline: "Nieve, termas y bosque andino",
    photos: [
      { src: commons("Camino Hotel (1252811351).jpg"), eyebrow: "Montaña", title: "Termas de Chillán", subtitle: "Volcán, nieve y aguas termales" },
      { src: commons("Canchas (1252931575).jpg"), eyebrow: "Ski", title: "Centro de esquí", subtitle: "Pistas reales de Termas de Chillán" },
      { src: commons("Termas Chillan.jpg"), eyebrow: "Termas", title: "Aguas termales", subtitle: "Relax al pie de la cordillera" },
      { src: commons("TermasChillan.JPG"), eyebrow: "Bosque", title: "Valle Hermoso", subtitle: "Montaña, senderos y paisaje andino" },
    ],
    categoryOverrides: {
      "info-dia": dailyInfoServices(
        "https://www.meteored.cl/tiempo-en_Termas+de+Chillan-America%2BSur-Chile-Biobio--1-18179.html",
        "https://www.theweather.com/termas-de-chillan.htm",
        "https://www.meteochile.gob.cl/PortalDMC-web/?reg=16",
        "Ñuble DMC",
      ),
      hospedajes: [
        { name: "Gran Hotel Termas" },
        { name: "Hotel Pirimahuida" },
        { name: "Cabañas Robles del Sol" },
      ],
      restaurantes: [
        { name: "Restaurante Snow Pub" },
        { name: "La Montaña · Parrilla" },
        { name: "Café Pirigallo" },
      ],
      turismo: [
        { name: "Centro de Ski" },
        { name: "Valle Las Trancas" },
        { name: "Volcán Chillán" },
      ],
      seguridad: [
        { name: "Farmacia de turno" },
        { name: "Ambulancia", meta: "131" },
        { name: "Bomberos", meta: "133" },
        { name: "PDI", meta: "134" },
        { name: "CONAF", meta: "130" },
        { name: "Rescate de montaña", meta: "136" },
        { name: "Rescate aéreo", meta: "138" },
        { name: "ONEMI", meta: "1432" },
        { name: "Seguridad ciudadana" },
        { name: "Plan de evacuación" },
        { name: "Veterinario de emergencia" },
      ],
      surf: [
        { name: "Sin oleaje" },
        { name: "Actividad: ski/trekking" },
        { name: "Reporte de nieve diario" },
      ],
      mareas: [
        { name: "Reporte nieve · 1.2 m" },
        { name: "Pistas abiertas · 18/22" },
      ],
    },
  },
  pichilemu: {
    key: "pichilemu",
    label: "Pichilemu",
    region: "O'Higgins · Costa",
    lat: -34.39,
    lon: -72.0,
    tagline: "Capital nacional del surf",
    photos: [
      { src: commons("Surfer at Punta de Lobos beach, Pichilemu.jpg"), eyebrow: "Surf", title: "Punta de Lobos", subtitle: "Las olas más icónicas de Chile" },
      { src: commons("Aerial view of Pichilemu, Chile.jpg"), eyebrow: "Playa", title: "Pichilemu desde el aire", subtitle: "Costa, ciudad y playa principal" },
      { src: commons("Punta de Lobos 2.jpg"), eyebrow: "Costa", title: "Acantilados y mar", subtitle: "Mirador panorámico al Pacífico" },
      { src: commons("Pichilemu - Cruz en Punta de Lobos - 1.jpg"), eyebrow: "Cultura", title: "Punta de Lobos", subtitle: "Paisaje costero reconocido de Pichilemu" },
    ],
    categoryOverrides: {
      "info-dia": dailyInfoServices(
        "https://www.meteored.cl/tiempo-en_Pichilemu-America%2BSur-Chile-Libertador%2BGeneral%2BBernardo%2BO%2BHiggins--1-18036.html",
        "https://www.theweather.com/pichilemu.htm",
        "https://www.meteochile.gob.cl/PortalDMC-web/?reg=6",
        "O'Higgins DMC",
      ),
      hospedajes: [
        { name: "Hotel Alaia" },
        { name: "Cabañas Punta de Lobos" },
        { name: "Hostal Pichilemu Surf" },
      ],
      restaurantes: [
        { name: "La Loca · Mariscos" },
        { name: "Buena Vista · Parrilla" },
        { name: "Café Wave" },
      ],
      turismo: [
        { name: "Punta de Lobos" },
        { name: "Playa Infiernillo" },
        { name: "Laguna Petrel" },
      ],
      surf: [
        { name: "Pichilemu Surf School" },
        { name: "Punta de Lobos Surf" },
        { name: "Escuela de Surf Infiernillo" },
        { name: "Surf House Pichilemu" },
      ],
      mareas: tideServices.pichilemu,
    },
  },
  maitencillo: {
    key: "maitencillo",
    label: "Maitencillo",
    region: "Valparaíso · Litoral Norte",
    lat: -32.65,
    lon: -71.43,
    tagline: "Playas familiares y bohemia costera",
    photos: [
      { src: commons("Maitencillo, Chile.JPG"), eyebrow: "Costa", title: "Maitencillo te espera", subtitle: "Playas amplias y atardeceres dorados" },
      { src: commons("Playa de maitencillo - panoramio.jpg"), eyebrow: "Playa", title: "Playa Maitencillo", subtitle: "Arena fina y mar tranquilo" },
      { src: commons("Maitencillo 2013.JPG"), eyebrow: "Balneario", title: "Costa de Maitencillo", subtitle: "Vista real del litoral norte" },
      { src: commons("Maitencillo, Caleta de pescadores - Flickr - Alanbritom.jpg"), eyebrow: "Vida local", title: "Caleta de pescadores", subtitle: "Oficios, mar y restaurantes con vista" },
    ],
    categoryOverrides: {
      "info-dia": dailyInfoServices(
        "https://www.meteored.cl/tiempo-en_Maitencillo-America%2BSur-Chile-Valparaiso--1-517359.html",
        "https://www.theweather.com/maitencillo.htm",
        "https://www.meteochile.gob.cl/PortalDMC-web/?reg=5m",
        "Valparaíso DMC",
      ),
      hospedajes: [
        { name: "Hotel Marbella Resort" },
        { name: "Cabañas Aguas Blancas" },
        { name: "Hostería Maitencillo" },
      ],
      restaurantes: [
        { name: "Las Brisas · Mariscos" },
        { name: "La Canasta" },
        { name: "Café del Mar" },
      ],
      turismo: [
        { name: "Playa Aguas Blancas" },
        { name: "Mirador Punta Liebre" },
        { name: "Caleta El Sauce" },
      ],
      surf: [
        { name: "Maitencillo Surf School" },
        { name: "Escuela de Surf Aguas Blancas" },
        { name: "Surf Norte Maitencillo" },
        { name: "Escuela de Surf El Abanico" },
      ],
      mareas: tideServices.maitencillo,
    },
  },
};

export function getTideServicesForLocation(location: LocationData): CategoryItem[] {
  if (location.categoryOverrides.mareas) {
    return location.categoryOverrides.mareas;
  }

  if (location.key === "cobquecura" || location.key === "pichilemu" || location.key === "maitencillo") {
    return tideServices[location.key];
  }

  return [];
}

export const locationList = Object.values(locations);
