import type { CategoryItem, CategoryKey } from "./categories";

export type LocationKey = "cobquecura" | "curanipe" | "constitucion" | "pichilemu" | "maitencillo";

export interface LocationData {
  key: LocationKey;
  label: string;
  region: string;
  lat: number;
  lon: number;
  tagline: string;
  photos: {
    src: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    credit?: { author: string; source: string; license: string; label: string };
  }[];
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

const curanipeWeather = "https://www.meteored.cl/tiempo-en_Curanipe-America%2BSur-Chile-Maule--1-17975.html";
const curanipeWeatherEn = "https://www.meteoblue.com/en/weather/14-days/curanipe_chile_3892888";
const constitucionWeather = "https://www.meteored.cl/tiempo-en_Constitucion-America%2BSur-Chile-Maule--1-18210.html";

const tideServices = {
  constitucion: [
    { name: "Meteored", url: constitucionWeather },
    { name: "Tabla de mareas para pesca", url: "https://tablademareas.com/cl/maule/constitucion" },
  ],
  curanipe: [
    { name: "Pronóstico de surf", url: "https://surfheight.com/curanipe" },
    { name: "Meteored", url: curanipeWeather, urlEn: curanipeWeatherEn },
    { name: "Tabla de mareas para pesca", url: "https://tablademareas.com/cl/maule/curanipe" },
  ],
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
} satisfies Record<LocationKey, CategoryItem[]>;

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
  curanipe: {
    key: "curanipe",
    label: "Curanipe",
    region: "Maule · Costa",
    lat: -35.8455,
    lon: -72.6357,
    tagline: "Playas, surf y caleta de pescadores",
    photos: [
      { src: commons("Curanipe.JPG", 1280), eyebrow: "Costa", title: "Vista de Curanipe", subtitle: "Paisajes del litoral del Maule", credit: { author: "Xarucoponce", source: "https://commons.wikimedia.org/wiki/File:Curanipe.JPG", license: "https://creativecommons.org/licenses/by-sa/3.0/", label: "CC BY-SA 3.0" } },
      { src: commons("Puesta sol San Pedro2.jpg", 1280), eyebrow: "Playa", title: "Atardecer en Curanipe", subtitle: "Puesta de sol en la roca de San Pedro", credit: { author: "Cristian Silva Guerrero", source: "https://commons.wikimedia.org/wiki/File:Puesta_sol_San_Pedro2.jpg", license: "https://creativecommons.org/licenses/by/3.0/", label: "CC BY 3.0" } },
    ],
    categoryOverrides: {
      "info-dia": dailyInfoServices(
        curanipeWeather,
        curanipeWeatherEn,
        "https://www.meteochile.gob.cl/PortalDMC-web/?reg=7",
        "Maule DMC",
      ),
      hospedajes: [{ name: "Hotel Boutique Punta Sirena" }],
      turismo: [
        { name: "Caleta de Curanipe", url: "https://vivepelluhue.cl/atractivos/" },
      ],
      surf: [{ name: "Curanipe Surf", url: "https://vivepelluhue.cl/negocio/curanipe-surf/" }],
      mareas: tideServices.curanipe,
    },
  },
  constitucion: {
    key: "constitucion",
    label: "Constitución",
    region: "Maule · Costa",
    lat: -35.33,
    lon: -72.42,
    tagline: "Río Maule y roqueríos frente al Pacífico",
    photos: [
      { src: commons("Piedra de la Iglesia.jpg", 960), eyebrow: "Costa", title: "Piedra de la Iglesia", subtitle: "Formaciones rocosas del litoral de Constitución", credit: { author: "Tomás Jorquera Sepúlveda", source: "https://commons.wikimedia.org/wiki/File:Piedra_de_la_Iglesia.jpg", license: "https://creativecommons.org/licenses/by/2.0/", label: "CC BY 2.0" } },
      { src: commons("Río Maule, costanera, El Maule, Constitución, Talca.jpg", 1280), eyebrow: "Naturaleza", title: "Costanera del río Maule", subtitle: "Paisajes junto al río en Constitución", credit: { author: "Paurba72", source: "https://commons.wikimedia.org/wiki/File:Río_Maule,_costanera,_El_Maule,_Constitución,_Talca.jpg", license: "https://creativecommons.org/licenses/by-sa/4.0/", label: "CC BY-SA 4.0" } },
    ],
    categoryOverrides: {
      "info-dia": dailyInfoServices(
        constitucionWeather,
        undefined,
        "https://www.meteochile.gob.cl/PortalDMC-web/?reg=7",
        "Maule DMC",
      ),
      turismo: [
        { name: "Piedra de la Iglesia" },
        { name: "Costanera del río Maule" },
      ],
      mareas: tideServices.constitucion,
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
  return location.categoryOverrides.mareas ?? tideServices[location.key];
}

export const locationList = Object.values(locations).sort((a, b) => a.lat - b.lat);
