import type { LucideIcon } from "lucide-react";

/** Un lugar de una ficha con varias direcciones. */
export interface PlaceSpot {
  address: string;
  locality: string;
  /** Dirección o coordenadas para abrir el mapa. */
  map: string;
}

export interface Place {
  id: string;
  name: string;
  category: string;
  logo?: string;
  /** Dibujo con color que se usa cuando no hay logo. */
  icon?: LucideIcon;
  color?: string;
  images: string[];
  description: string;
  /** El servicio no existe en la localidad y se muestra el más cercano: se explica aquí. */
  nearest?: string;
  hours: string;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  websiteLabel?: string;
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
  mapsQuery: string;
  /** Servicio que está en varias direcciones: cada una lleva su botón para llegar. */
  spots?: PlaceSpot[];
  /** Espacio libre: la ficha se muestra como ejemplo, con este enlace para publicar. */
  exampleHref?: string;
}

const stock = (q: string, i = 1) =>
  `https://images.unsplash.com/photo-${q}?auto=format&fit=crop&w=1200&q=80&v=${i}`;

export const places: Record<string, Place> = {
  municipalidad: {
    id: "municipalidad",
    name: "Municipalidad de INFOMAR",
    category: "Servicios públicos",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Municipalidad&backgroundColor=1a4a6e",
    images: [
      stock("1486325212027-8081e485255e", 1),
      stock("1497366216548-37526070297c", 2),
      stock("1568992687947-868a62a9f521", 3),
    ],
    description:
      "Edificio municipal que ofrece atención al vecino, trámites, permisos, patentes comerciales y certificados. Centro administrativo de la comuna con atención bilingüe en temporada alta.",
    hours: "Lun a Vie · 08:30 a 17:00",
    address: "Av. Costanera 1234, INFOMAR",
    phone: "+56 9 1234 5678",
    email: "contacto@municipalidad-infomar.cl",
    website: "https://municipalidad-infomar.cl",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: "56912345678",
    mapsQuery: "Municipalidad+INFOMAR",
  },
  hospital: {
    id: "hospital",
    name: "Hospital Comunal",
    category: "Servicios públicos",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Hospital&backgroundColor=0c2340",
    images: [
      stock("1551076805-e1869033e561", 1),
      stock("1538108149393-fbbd81895907", 2),
      stock("1516574187841-cb9cc2ca948b", 3),
    ],
    description:
      "Centro de salud con atención de urgencia 24 horas, especialidades médicas, pediatría y maternidad. Cuenta con farmacia y servicio de ambulancia.",
    hours: "Urgencia 24h · Especialidades 08:00 a 20:00",
    address: "Calle Salud 456, INFOMAR",
    phone: "+56 2 2345 6789",
    email: "info@hospital-infomar.cl",
    website: "https://hospital-infomar.cl",
    whatsapp: "56923456789",
    mapsQuery: "Hospital+Comunal+INFOMAR",
  },
  correos: {
    id: "correos",
    name: "Correos de Chile",
    category: "Servicios públicos",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Correos&backgroundColor=c9a84c",
    images: [stock("1586892478025-2b5472316bf4", 1), stock("1554188248-986adbb73be4", 2)],
    description:
      "Servicio postal nacional e internacional, encomiendas, envíos express y casillas postales.",
    hours: "Lun a Vie · 09:00 a 18:00 · Sáb · 09:00 a 13:00",
    address: "Plaza de Armas 789, INFOMAR",
    phone: "+56 600 950 2020",
    email: "contacto@correos.cl",
    website: "https://correos.cl",
    mapsQuery: "Correos+INFOMAR",
  },
  registro: {
    id: "registro",
    name: "Registro Civil",
    category: "Servicios públicos",
    logo: "https://api.dicebear.com/7.x/initials/svg?seed=Registro&backgroundColor=2d8a9e",
    images: [stock("1450101499163-c8848c66ca85", 1), stock("1497366754035-f200968a6e72", 2)],
    description:
      "Trámites de cédulas de identidad, pasaportes, matrimonios y certificados oficiales.",
    hours: "Lun a Vie · 08:30 a 14:00",
    address: "Av. Principal 321, INFOMAR",
    phone: "+56 600 370 2000",
    email: "atencion@registrocivil.cl",
    website: "https://registrocivil.cl",
    mapsQuery: "Registro+Civil+INFOMAR",
  },
};
