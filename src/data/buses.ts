import type { LocationKey } from "./locations";

export type BusDay = "week" | "saturday" | "sunday";

export interface Departure {
  time: string;
  /** Paradas informadas por la línea, en orden y sin incluir el origen. */
  stops: string[];
  unconfirmed?: boolean;
}

export interface BusRoute {
  id: string;
  from: string;
  to: string;
  boarding?: string;
  days: Record<BusDay, Departure[]>;
  /** Avisos por día cuando falta confirmar algo. */
  notes?: Partial<Record<BusDay, string>>;
  /** Marca las salidas que no pasan por esta localidad. */
  mustReach?: string;
}

export interface BusCompany {
  id: string;
  name: string;
  summary: string;
  phone?: string;
  whatsapp?: string;
  bookingUrl?: string;
  /** Dónde se toma el bus, para las líneas sin horarios en la guía. */
  boardingPlaces?: { town: string; place: string }[];
  routes: BusRoute[];
}

const dep = (time: string, stops: string, unconfirmed?: boolean): Departure => ({
  time,
  stops: stops.split(" - "),
  ...(unconfirmed ? { unconfirmed } : {}),
});

const petoch: BusCompany = {
  id: "petoch",
  name: "Petoch",
  summary: "Chillán · Cobquecura · Buchupureo",
  routes: [
    {
      id: "cobquecura-chillan",
      from: "Cobquecura",
      to: "Chillán",
      boarding: "Oficina de Petoch",
      days: {
        week: [
          dep("06:30", "Quirihue - Chillán"),
          dep("08:00", "Quirihue - Chillán"),
          dep("08:40", "Quirihue - Ninhue - Chillán"),
          dep("10:00", "Quirihue - Ninhue - Chillán"),
          dep("14:00", "Quirihue - Chillán"),
          dep("15:45", "Quirihue - Chillán"),
          dep("16:45", "Quirihue - Chillán"),
          dep("18:00", "Quirihue - Chillán"),
        ],
        saturday: [
          dep("06:30", "Quirihue - Chillán"),
          dep("08:00", "Quirihue - Chillán"),
          dep("10:00", "Quirihue - Ninhue - Chillán"),
          dep("13:00", "Quirihue - Chillán"),
          dep("16:45", "Quirihue - Chillán"),
          dep("18:00", "Quirihue - Chillán"),
        ],
        sunday: [dep("16:45", "Quirihue - Chillán"), dep("18:00", "Quirihue - Chillán")],
      },
    },
    {
      id: "chillan-cobquecura",
      from: "Chillán",
      to: "Cobquecura",
      boarding: "Terminal Paseo La Merced",
      mustReach: "Cobquecura",
      days: {
        week: [
          dep("06:30", "Quirihue - Cobquecura - Buchupureo"),
          dep("09:00", "Ninhue - Quirihue - Cobquecura - Buchupureo"),
          dep("12:00", "San Nicolás - Quirihue"),
          dep("12:30", "Ninhue - Quirihue"),
          dep("13:00", "Quirihue - Cobquecura"),
          dep("13:30", "Ninhue - Quirihue - Cobquecura - Buchupureo"),
          dep("15:00", "San Nicolás - Quirihue - Cobquecura"),
          dep("15:30", "Ninhue - Quirihue - Cobquecura"),
          dep("16:00", "San Nicolás - Quirihue - Coelemu"),
          dep("16:30", "Ninhue - Quirihue - Cobquecura - Buchupureo"),
          dep("19:00", "Quirihue - Cobquecura - Buchupureo"),
          dep("19:10", "San Nicolás"),
          dep("19:20", "San Nicolás - Ninhue - Quirihue"),
        ],
        saturday: [
          dep("06:30", "San Nicolás - Quirihue - Cobquecura"),
          dep("09:00", "Ninhue - Quirihue - Cobquecura - Buchupureo"),
          dep("12:30", "San Nicolás - Quirihue"),
          dep("13:00", "San Nicolás - Quirihue"),
          dep("13:30", "Ninhue - Quirihue - Cobquecura - Buchupureo"),
          dep("15:00", "Quirihue - Cobquecura"),
          dep("15:30", "San Nicolás - Ninhue - Quirihue"),
          dep("16:00", "San Nicolás - Quirihue - Coelemu"),
          dep("16:30", "Ninhue - Cobquecura - Buchupureo"),
          dep("19:15", "Quirihue - Cobquecura - Buchupureo"),
        ],
        sunday: [dep("07:30", "Cobquecura - Buchupureo")],
      },
    },
    {
      id: "buchupureo-chillan",
      from: "Buchupureo",
      to: "Chillán",
      boarding: "Guillermo Cox con Sargento Aldea",
      days: {
        week: [
          dep("06:10", "Cobquecura - Quirihue - Chillán"),
          dep("07:30", "Cobquecura - Quirihue - Chillán"),
          dep("08:20", "Cobquecura - Quirihue - Chillán"),
          dep("09:30", "Cobquecura - Quirihue - Chillán"),
          dep("13:30", "Cobquecura - Quirihue - Chillán"),
          dep("16:30", "Cobquecura - Quirihue - Chillán"),
        ],
        saturday: [],
        sunday: [dep("16:30", "Quirihue - Chillán")],
      },
    },
    {
      id: "quirihue-chillan",
      from: "Quirihue",
      to: "Chillán",
      boarding: "Terminal de Quirihue",
      days: {
        week: [
          dep("07:15", "San Nicolás - Chillán"),
          dep("07:25", "Ninhue - Chillán"),
          dep("07:30", "San Nicolás - Chillán"),
          dep("08:00", "San Nicolás - Chillán"),
          dep("08:30", "Ninhue - Chillán"),
          dep("09:00", "San Nicolás - Chillán"),
          dep("09:30", "Ninhue - Chillán"),
          dep("10:40", "San Nicolás - Chillán"),
          dep("13:50", "Ninhue - Chillán"),
          dep("15:00", "San Nicolás - Chillán"),
          dep("16:00", "San Nicolás - Chillán"),
          dep("16:30", "Ninhue - Chillán"),
          dep("17:50", "San Nicolás - Chillán"),
          dep("18:50", "San Nicolás - Chillán"),
        ],
        saturday: [
          dep("07:30", "Ninhue - Chillán"),
          dep("08:00", "Ninhue - San Nicolás - Chillán"),
          dep("09:00", "San Nicolás - Chillán"),
          dep("09:30", "Ninhue - Chillán"),
          dep("10:40", "Ninhue - Chillán"),
          dep("14:00", "San Nicolás - Chillán"),
          dep("15:00", "San Nicolás - Chillán"),
          dep("17:50", "San Nicolás - Chillán"),
          dep("18:50", "San Nicolás - Chillán"),
        ],
        sunday: [dep("17:50", "Chillán"), dep("18:50", "Chillán")],
      },
    },
  ],
};

const magabus: BusCompany = {
  id: "magabus",
  name: "Magabus",
  summary: "Concepción · Cobquecura · Buchupureo",
  phone: "+56 2 2514 7773",
  routes: [
    {
      id: "cobquecura-concepcion",
      from: "Cobquecura",
      to: "Concepción",
      boarding: "Calle Independencia",
      days: {
        week: [dep("06:00", "Concepción"), dep("15:15", "Concepción")],
        saturday: [dep("06:00", "Concepción"), dep("15:15", "Concepción")],
        sunday: [dep("15:15", "Concepción")],
      },
    },
    {
      id: "concepcion-cobquecura",
      from: "Concepción",
      to: "Cobquecura",
      boarding: "Calle Heras 99",
      days: {
        week: [dep("09:35", "Cobquecura - Buchupureo"), dep("18:30", "Cobquecura - Buchupureo")],
        saturday: [dep("10:40", "Cobquecura - Buchupureo")],
        sunday: [dep("10:40", "Cobquecura - Buchupureo"), dep("18:30", "Cobquecura - Buchupureo")],
      },
    },
    {
      id: "buchupureo-concepcion",
      from: "Buchupureo",
      to: "Concepción",
      boarding: "Guillermo Cox con Sargento Aldea",
      days: {
        week: [dep("05:45", "Concepción"), dep("15:00", "Concepción")],
        saturday: [dep("05:45", "Concepción"), dep("15:00", "Concepción")],
        sunday: [dep("15:00", "Concepción")],
      },
    },
  ],
};

const emeBus: BusCompany = {
  id: "eme-bus",
  name: "Eme Bus",
  summary: "Santiago · Cobquecura",
  phone: "600 6000 530",
  whatsapp: "56968188000",
  bookingUrl: "https://emebus.cl/",
  boardingPlaces: [
    { town: "Cobquecura", place: "Paradero de Eme Bus" },
    { town: "Santiago", place: "Terminal Sur, Alameda 3850" },
  ],
  routes: [],
};

export const busUpdated = { ES: "29 de diciembre de 2026", EN: "December 29, 2026" };

export const busesByLocation: Partial<Record<LocationKey, BusCompany[]>> = {
  cobquecura: [petoch, magabus, emeBus],
};
