import type { LocationKey } from "./locations";

/** Negocio publicado en la guía. Solo lleva los datos que el negocio confirmó. */
export interface Business {
  name: string;
  /** Rubro tal como aparece en la lista: Supermercados, Ferreterías, Hotel… */
  service: string;
  location: LocationKey;
  description?: string;
  logo?: string;
  photos: string[];
  phone?: string;
  address?: string;
  /** Dirección o coordenadas para abrir el mapa. Si falta, se usa la dirección. */
  map?: string;
  hours?: string;
  /** Vacío si el celular existe pero no está confirmado que atienda por WhatsApp. */
  whatsapp?: string;
  facebook?: string;
  instagram?: string;
  website?: string;
}

/** Negocios publicados, con pago al día y autorización para mostrar sus datos. */
export const businesses: Business[] = [
  {
    name: "CRAV",
    service: "Fotografía y video",
    location: "cobquecura",
    description: "Fotografía y video de sesiones de surf. También paisaje y estilo de vida.",
    photos: [1, 2, 3, 4, 5].map((n) => `/negocios/crav/foto-${n}.jpg`),
    logo: "/negocios/crav/logo.jpg",
    facebook: "https://www.facebook.com/cravph/",
    instagram: "https://www.instagram.com/_crav/",
  },
];

/** Negocios de un rubro en la localidad, por orden alfabético para no destacar a ninguno. */
export function getBusinesses(service: string, location: LocationKey): Business[] {
  return businesses
    .filter((business) => business.service === service && business.location === location)
    .sort((a, b) => a.name.localeCompare(b.name, "es", { numeric: true }));
}
