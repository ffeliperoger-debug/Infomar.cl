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

/**
 * Negocios publicados: los que contrataron su aviso y datos útiles para la comunidad.
 * Farmacias (2027-01-01): página de Facebook de la farmacia (Cobquecura), vivepelluhue.cl,
 * turismo municipal (Curanipe), y registro de farmacias del Ministerio de Salud (Pichilemu y Maitencillo).
 */
export const businesses: Business[] = [
  {
    name: "Farmacia Yadah",
    service: "Farmacias",
    location: "cobquecura",
    photos: [],
    hours: "Consulta el horario por teléfono",
    address: "Chacabuco 773, Cobquecura",
    phone: "+56 9 3590 2371",
    whatsapp: "",
    facebook: "https://www.facebook.com/people/Farmacia-Yadah-Cobquecura/100083265366453/",
  },
  {
    name: "Farmacia Curanipe",
    service: "Farmacias",
    location: "curanipe",
    photos: [],
    address: "Padre Samuel Jofré 434, Curanipe",
  },
  {
    name: "Farmacia Vientos de Mar",
    service: "Farmacias",
    location: "pichilemu",
    photos: [],
    hours: "09:00 a 21:00. Puede cambiar según el día",
    address: "Avenida Millaco 534, local 13 A, Pichilemu",
    map: "-34.3896409,-72.0130995",
  },
  {
    name: "Farmacia Ahumada",
    service: "Farmacias",
    location: "maitencillo",
    photos: [],
    hours: "09:00 a 19:00. Puede cambiar según el día",
    address: "San Isidro Gaete 476, local 2, Maitencillo",
    phone: "+56 2 2631 3795",
    map: "-32.6342667,-71.4240618",
  },
];

/** Negocios de un rubro en la localidad, por orden alfabético para no destacar a ninguno. */
export function getBusinesses(service: string, location: LocationKey): Business[] {
  return businesses
    .filter((business) => business.service === service && business.location === location)
    .sort((a, b) => a.name.localeCompare(b.name, "es", { numeric: true }));
}
