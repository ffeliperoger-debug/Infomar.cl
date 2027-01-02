import type { Business } from "./businesses";
import type { LocationKey } from "./locations";

/** Nombre con que aparecen en la lista de Transporte. */
export const busTerminalService = "Terminal de buses";

type Terminal = Omit<Business, "service" | "location" | "photos">;

const terminal = (
  name: string,
  address: string,
  phone?: string,
  extra: Partial<Terminal> = {},
): Terminal => ({
  name,
  address,
  phone,
  map: `${name}, ${address}, Chile`,
  ...extra,
});

/** Los dos de Santiago se suman a los de cada localidad. Fuente: santiagoturismo.cl (2027-01-02). */
const santiago = [
  terminal("Terminal Sur", "Alameda 3850, Santiago", "+56 2 2376 1750"),
  terminal("Terminal Alameda", "Alameda 3750, Santiago", "+56 2 2822 7500"),
];

/**
 * Terminales que sirven a cada localidad, con las redes que se pudieron confirmar (2027-01-02).
 * Fuentes: Municipalidad de Chillán, sitios de los terminales de Collao, Viña del Mar, Cauquenes y O'Higgins,
 * Facebook del terminal de Talca, vivepelluhue.cl (Curanipe) y OpenStreetMap (Pichilemu y Quirihue).
 * San Fernando y Valparaíso: solo directorios.
 */
const byLocation: Record<LocationKey, Terminal[]> = {
  cobquecura: [
    terminal("Terminal de Quirihue", "José Joaquín Pérez 550, Quirihue", undefined, {
      map: "-36.282445,-72.546129",
    }),
    terminal("Terminal Paseo La Merced", "Maipón 890, Chillán", "+56 42 222 3606"),
    terminal("Terminal María Teresa", "Av. O'Higgins 010, Chillán", "+56 42 227 2149"),
    terminal("Terminal Collao", "Tegualda 860, Concepción", "+56 41 274 9000"),
  ],
  curanipe: [
    terminal(
      "Terminal de Buses Curanipe",
      "Arturo Prat s/n, avenida Costanera, Curanipe",
      "+56 9 2692 2271",
      { whatsapp: "", map: "-35.84553,-72.63821" },
    ),
    terminal("Terminal de Buses Cauquenes", "Errázuriz 778, Cauquenes", "+56 73 251 2665", {
      website: "https://terminalcauquenes.cl/",
    }),
    terminal("Terminal de Buses Talca", "2 Sur 1920, Talca", "+56 71 298 1100", {
      facebook: "https://www.facebook.com/p/Terminal-De-Buses-De-Talca-100087947454946/",
      website: "https://terminaltalca.cl/",
    }),
  ],
  pichilemu: [
    terminal("Terminal de Buses Pichilemu", "Millaco 534, Pichilemu", undefined, {
      map: "-34.39072,-72.01546",
    }),
    terminal(
      "Terminal de Buses San Fernando",
      "Manso de Velasco con Rancagua, San Fernando",
      "+56 72 271 3912",
    ),
    terminal("Terminal O'Higgins", "Av. O'Higgins 0484, Rancagua", "+56 72 222 5425", {
      facebook: "https://www.facebook.com/terminalohiggins/",
      website: "https://www.terminalohiggins.cl/",
    }),
  ],
  maitencillo: [
    terminal(
      "Terminal de Buses Viña del Mar",
      "Av. Valparaíso 1055, Viña del Mar",
      "+56 32 275 2000",
    ),
    terminal("Terminal Rodoviario Valparaíso", "Pedro Montt 2860, Valparaíso", "+56 32 293 9695"),
  ],
};

export const getBusTerminals = (location: LocationKey): Business[] =>
  [...byLocation[location], ...santiago].map((item) => ({
    ...item,
    service: busTerminalService,
    location,
    photos: [],
    description: item.phone
      ? "Llama al terminal antes de viajar para confirmar tu bus."
      : undefined,
  }));
