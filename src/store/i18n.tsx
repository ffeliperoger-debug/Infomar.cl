import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "ES" | "EN";

const dict = {
  ES: {
    "nav.categories": "Categorías",
    "nav.today": "Hoy",
    "nav.services": "Servicios",
    "nav.ads": "Publicidad",
    "nav.platform": "¿Quiénes somos?",
    "nav.contact": "Contacto",
    "nav.home": "Inicio",
    "header.advertise": "Publica con nosotros",
    "header.tagline": "Tu guía local de la costa de Chile",
    "search.label": "Buscador",
    "search.location": "Ubicación:",
    "search.category": "Categoría:",
    "search.all": "Todas",
    "search.searching": "Buscando...",
    "search.locationUpdated": "Ubicación actualizada",
    "search.allCats": "todas las categorías",
    "search.inLoc": (cat: string, loc: string) => `${cat} en ${loc}`,
    "hero.live": "En vivo",
    "hero.loading": "Cargando...",
    "hero.feels": "Sensación",
    "hero.humidity": "Humedad",
    "hero.uv": "UV",
    "hero.moon": "Fase lunar",
    "hero.fullMoon": "Luna llena",
    "hero.sunrise": "Amanecer",
    "hero.sunset": "Atardecer",
    "hero.tagline": "te entrega toda la información que necesitas en un solo lugar.",
    "carousel.previous": "Foto anterior",
    "carousel.next": "Foto siguiente",
    "carousel.pause": "Pausar carrusel",
    "carousel.play": "Reanudar carrusel",

    "grid.showing": "Mostrando información de",
    "grid.publicServices": "Servicios públicos · acceso directo",
    "card.items": (n: number) => `${n} elementos`,
    "ad.label": "Publicidad",
    "modal.contact": "Contacto y enlaces",
    "modal.website": "Sitio web",
    "modal.directions": "Cómo llegar",
    "modal.call": "Llamar ahora",
    "footer.about": "Centro de información local para la costa de Chile. Turismo, servicios y espacios publicitarios en un solo lugar.",
    "footer.explore": "Explorar",
    "footer.exploreCats": "Categorías",
    "footer.exploreInfo": "Información del día",
    "footer.exploreServices": "Servicios públicos",
    "footer.exploreAds": "Publicidad",
    "footer.contact": "Contacto",
    "footer.rights": "Todos los derechos reservados.",
    "footer.designed": "Diseñado con cariño para la comunidad local.",
    "weather.clear": "Despejado",
    "weather.partly": "Parcialmente nublado",
    "weather.fog": "Niebla",
    "weather.rain": "Lluvia",
    "weather.snow": "Nieve",
    "weather.showers": "Chubascos",
    "weather.storm": "Tormenta",
  },
  EN: {
    "nav.categories": "Categories",
    "nav.today": "Today",
    "nav.services": "Services",
    "nav.ads": "Advertising",
    "nav.platform": "Who we are",
    "nav.contact": "Contact",
    "nav.home": "Home",
    "header.advertise": "Advertise with us",
    "header.tagline": "Your local guide to the Chilean coast",
    "search.label": "Search",
    "search.location": "Location:",
    "search.category": "Category:",
    "search.all": "All",
    "search.searching": "Searching...",
    "search.locationUpdated": "Location updated",
    "search.allCats": "all categories",
    "search.inLoc": (cat: string, loc: string) => `${cat} in ${loc}`,
    "hero.live": "Live",
    "hero.loading": "Loading...",
    "hero.feels": "Feels like",
    "hero.humidity": "Humidity",
    "hero.uv": "UV",
    "hero.moon": "Moon phase",
    "hero.fullMoon": "Full moon",
    "hero.sunrise": "Sunrise",
    "hero.sunset": "Sunset",
    "hero.tagline": "brings you all the information you need in one place.",
    "carousel.previous": "Previous photo",
    "carousel.next": "Next photo",
    "carousel.pause": "Pause slideshow",
    "carousel.play": "Resume slideshow",

    "grid.showing": "Showing information for",
    "grid.publicServices": "Public services · quick access",
    "card.items": (n: number) => `${n} items`,
    "ad.label": "Advertising",
    "modal.contact": "Contact & links",
    "modal.website": "Website",
    "modal.directions": "Directions",
    "modal.call": "Call now",
    "footer.about": "Local information hub for the Chilean coast. Tourism, services and advertising spaces all in one place.",
    "footer.explore": "Explore",
    "footer.exploreCats": "Categories",
    "footer.exploreInfo": "Today's info",
    "footer.exploreServices": "Public services",
    "footer.exploreAds": "Advertising",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",
    "footer.designed": "Designed with love for the local community.",
    "weather.clear": "Clear",
    "weather.partly": "Partly cloudy",
    "weather.fog": "Fog",
    "weather.rain": "Rain",
    "weather.snow": "Snow",
    "weather.showers": "Showers",
    "weather.storm": "Storm",
  },
} as const;

type Key = keyof (typeof dict)["ES"];

// Free-text translations (ES source → EN). Unknown strings pass through.
import { english } from "./english";

const enMap: Record<string, string> = {
  // Category titles
  "Información del día": "Today's info",
  "Tablas de mareas": "Tide tables",
  "Pronóstico de nieve": "Snow forecast",
  "Seguridad": "Safety",
  "Hospedajes": "Lodging",
  "Restaurantes": "Restaurants",
  "Servicios públicos": "Public services",
  "Turismo": "Tourism",
  "Eventos": "Events",
  "Tiendas": "Shops",
  "Surf": "Surf",
  "Emergencias": "Emergencies",

  // Category items
  "Pronóstico del tiempo": "Weather forecast",
  "Radiación UV (riesgo solar)": "UV radiation (sun risk)",
  "Radiación UV: qué es y niveles": "UV radiation: meaning and levels",
  "Radiación UV del día": "Today's UV radiation",
  "Clima ": "Weather",
  "Radiación UV": "UV index",
  "Viento y oleaje": "Wind and swell",
  "Salida y puesta de sol": "Sunrise and sunset",
  "Pleamar": "High tide",
  "Bajamar": "Low tide",
  "Carabineros · 133": "Police · 133",
  "Salvavidas en playa": "Beach lifeguards",
  "Alertas vigentes": "Active alerts",
  "Hotel Bahía Azul": "Hotel Bahía Azul",
  "Cabañas Mirador": "Mirador Cabins",
  "Hostal del Surf": "Surf Hostel",
  "La Caleta · Mariscos": "La Caleta · Seafood",
  "Mar y Tierra · Parrilla": "Mar y Tierra · Grill",
  "Café del Puerto": "Café del Puerto",
  "Municipalidad": "City Hall",
  "Hospital": "Hospital",
  "Correos de Chile": "Chile Post",
  "Registro Civil": "Civil Registry",
  "Miradores costeros": "Coastal viewpoints",
  "Rutas de montaña": "Mountain trails",
  "Tours en lancha": "Boat tours",
  "Festival del Mar · Sáb 22": "Sea Festival · Sat 22",
  "Feria artesanal · Dom": "Craft fair · Sun",
  "Campeonato de surf": "Surf championship",
  "Supermercados": "Supermarkets",
  "Farmacias 24h": "24h Pharmacies",
  "Surf shops": "Surf shops",
  "Olas: 1.5 m": "Waves: 1.5 m",
  "Viento: SW 12 km/h": "Wind: SW 12 km/h",
  "Mejor hora: 09:00": "Best time: 09:00",
  "Olas: 1.8 m": "Waves: 1.8 m",
  "Viento: SW 14 km/h": "Wind: SW 14 km/h",
  "Mejor hora: 10:00": "Best time: 10:00",
  "Olas: 2.4 m": "Waves: 2.4 m",
  "Viento: SW 18 km/h": "Wind: SW 18 km/h",
  "Mejor hora: 08:30": "Best time: 08:30",
  "Olas: 1.4 m": "Waves: 1.4 m",
  "Viento: SW 10 km/h": "Wind: SW 10 km/h",
  "Mejor hora: 09:30": "Best time: 09:30",
  "Sin oleaje": "No swell",
  "Actividad: ski/trekking": "Activity: ski/trekking",
  "Reporte de nieve diario": "Daily snow report",
  "No aplica (cordillera)": "N/A (mountains)",
  "Reporte nieve · 1.2 m": "Snow report · 1.2 m",
  "Pistas abiertas · 18/22": "Open slopes · 18/22",
  "Ambulancia · 131": "Ambulance · 131",
  "Bomberos · 132": "Firefighters · 132",
  "Rescate marítimo · 137": "Sea rescue · 137",

  // Lodging / restaurants / tourism (per-location overrides)
  "Hotel Arco de Piedra": "Hotel Arco de Piedra",
  "Cabañas Cobquecura": "Cobquecura Cabins",
  "Hostal La Lobería": "La Lobería Hostel",
  "El Refugio del Pescador": "The Fisherman's Refuge",
  "Café de la Plaza": "Plaza Café",
  "Lobería · mirador": "Sea lion colony · viewpoint",
  "Iglesia de piedra": "Stone church",
  "Playa Taucú": "Taucú Beach",
  "Gran Hotel Termas": "Grand Hot Springs Hotel",
  "Hotel Pirimahuida": "Hotel Pirimahuida",
  "Cabañas Robles del Sol": "Robles del Sol Cabins",
  "Restaurante Snow Pub": "Snow Pub Restaurant",
  "La Montaña · Parrilla": "La Montaña · Grill",
  "Café Pirigallo": "Café Pirigallo",
  "Centro de Ski": "Ski Center",
  "Valle Las Trancas": "Las Trancas Valley",
  "Volcán Chillán": "Chillán Volcano",
  "Hotel Alaia": "Hotel Alaia",
  "Cabañas Punta de Lobos": "Punta de Lobos Cabins",
  "Hostal Pichilemu Surf": "Pichilemu Surf Hostel",
  "La Loca · Mariscos": "La Loca · Seafood",
  "Buena Vista · Parrilla": "Buena Vista · Grill",
  "Café Wave": "Café Wave",
  "Punta de Lobos": "Punta de Lobos",
  "Playa Infiernillo": "Infiernillo Beach",
  "Laguna Petrel": "Petrel Lagoon",
  "Hotel Marbella Resort": "Marbella Resort Hotel",
  "Cabañas Aguas Blancas": "Aguas Blancas Cabins",
  "Hostería Maitencillo": "Maitencillo Inn",
  "Las Brisas · Mariscos": "Las Brisas · Seafood",
  "La Canasta": "La Canasta",
  "Café del Mar": "Café del Mar",
  "Playa Aguas Blancas": "Aguas Blancas Beach",
  "Mirador Punta Liebre": "Punta Liebre Viewpoint",
  "Caleta El Sauce": "El Sauce Cove",

  // Location labels and regions
  "Cobquecura": "Cobquecura",
  "Termas de Chillán": "Chillán Hot Springs",
  "Pichilemu": "Pichilemu",
  "Maitencillo": "Maitencillo",
  "Costa · Ñuble": "Coast · Ñuble",
  "Ñuble · Cordillera": "Ñuble · Mountains",
  "Costa · O'Higgins": "Coast · O'Higgins",
  "Costa norte · Valparaíso": "North Coast · Valparaíso",

  // Hero photos
  "Costa": "Coast",
  "Playa": "Beach",
  "Pueblo": "Town",
  "Naturaleza": "Nature",
  "Montaña": "Mountain",
  "Ski": "Ski",
  "Termas": "Hot Springs",
  "Bosque": "Forest",
  "Cultura": "Culture",
  "Sunset": "Sunset",
  "Vida local": "Local life",

  "Cobquecura te recibe": "Cobquecura welcomes you",
  "Arenas oscuras, lobos marinos y olas largas": "Dark sands, sea lions and long waves",
  "Caminatas infinitas": "Endless walks",
  "Kilómetros de playa abierta al Pacífico": "Miles of open Pacific beach",
  "Iglesia de piedra ": "Stone church",
  "Patrimonio único del sur de Chile": "Unique heritage of southern Chile",
  "Lobería de Cobquecura": "Cobquecura sea lion colony",
  "Avistamiento de fauna marina todo el año": "Marine wildlife watching year-round",

  // (Termas de Chillán already mapped above)

  "Volcán, nieve y aguas termales": "Volcano, snow and thermal waters",
  "Centro de esquí": "Ski resort",
  "Pistas para todos los niveles": "Slopes for every level",
  "Aguas termales": "Thermal waters",
  "Relax al pie de la cordillera": "Relaxation at the foot of the Andes",
  "Senderos andinos": "Andean trails",
  "Trekking entre araucarias y coigües": "Trekking among araucarias and coigües",

  "Las olas más icónicas de Chile": "Chile's most iconic waves",
  "Playa Principal": "Main Beach",
  "Atardeceres pintados de coral": "Coral-painted sunsets",
  "Acantilados y mar": "Cliffs and sea",
  "Mirador panorámico al Pacífico": "Panoramic Pacific viewpoint",
  "Pueblo surfista": "Surf town",
  "Gastronomía, ferias y vida bohemia": "Food, markets and bohemian life",

  "Maitencillo te espera": "Maitencillo awaits you",
  "Playas amplias y atardeceres dorados": "Wide beaches and golden sunsets",
  "Arena fina y mar tranquilo": "Fine sand and calm sea",
  "Atardeceres únicos": "Unique sunsets",
  "El Pacífico se incendia cada tarde": "The Pacific ignites every evening",
  "Gastronomía costera": "Coastal cuisine",
  "Caletas, ferias y restaurantes con vista": "Coves, markets and restaurants with a view",

  // Ads
  "Tu negocio aquí": "Your business here",
  "Llega a miles de turistas cada semana. Espacios desde $20.000/mes.": "Reach thousands of tourists every week. Spaces from $20,000/month.",
  "Quiero anunciar": "I want to advertise",
  "Surf Shop Pacífico": "Pacific Surf Shop",
  "Tablas, trajes y clases para todos los niveles. 15% off esta semana.": "Boards, suits and lessons for every level. 15% off this week.",
  "Ver tienda": "View shop",
  // (Hotel Bahía Azul already mapped above)

  "Vista al mar, desayuno incluido y piscina infinita. Reserva directa.": "Sea view, breakfast included and infinity pool. Book direct.",
  "Reservar": "Book now",

  // Places (modal)
  "Municipalidad de INFOMAR": "INFOMAR City Hall",
  "Edificio municipal que ofrece atención al vecino, trámites, permisos, patentes comerciales y certificados. Centro administrativo de la comuna con atención bilingüe en temporada alta.":
    "Municipal building offering citizen services, paperwork, permits, business licenses and certificates. Administrative center of the district with bilingual service in high season.",
  "Lun a Vie · 08:30 a 17:00": "Mon to Fri · 08:30 to 17:00",
  "Av. Costanera 1234, INFOMAR": "Costanera Ave. 1234, INFOMAR",
  "Hospital Comunal": "Community Hospital",
  "Centro de salud con atención de urgencia 24 horas, especialidades médicas, pediatría y maternidad. Cuenta con farmacia y servicio de ambulancia.":
    "Health center with 24-hour emergency care, medical specialties, pediatrics and maternity. Includes pharmacy and ambulance service.",
  "Urgencia 24h · Especialidades 08:00 a 20:00": "24h Emergency · Specialties 08:00 to 20:00",
  "Calle Salud 456, INFOMAR": "Salud St. 456, INFOMAR",
  "Servicio postal nacional e internacional, encomiendas, envíos express y casillas postales.":
    "National and international postal service, parcels, express shipping and PO boxes.",
  "Lun a Vie · 09:00 a 18:00 · Sáb · 09:00 a 13:00": "Mon to Fri · 09:00 to 18:00 · Sat · 09:00 to 13:00",
  "Plaza de Armas 789, INFOMAR": "Plaza de Armas 789, INFOMAR",
  "Trámites de cédulas de identidad, pasaportes, matrimonios y certificados oficiales.":
    "ID cards, passports, marriages and official certificates.",
  "Lun a Vie · 08:30 a 14:00": "Mon to Fri · 08:30 to 14:00",
  "Av. Principal 321, INFOMAR": "Main Ave. 321, INFOMAR",
};


interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: <K extends Key>(key: K) => (typeof dict)["ES"][K];
  tx: (es: string) => string;
}

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ES");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (saved === "ES" || saved === "EN") setLangState(saved);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  useEffect(() => {
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  const t = (<K extends Key>(key: K) => dict[lang][key]) as Ctx["t"];
  const tx = (es: string) => (lang === "EN" ? english[es] ?? enMap[es] ?? es : es);

  return <I18nContext.Provider value={{ lang, setLang, t, tx }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
