/** Niveles del índice UV. Es el único criterio que usa el sitio. */
export const uvLevels = [
  { from: 0, range: "0-2", label: "Bajo", color: "bg-emerald-500", box: "bg-emerald-50 text-emerald-950", text: "Riesgo bajo. Protección básica si estarás mucho rato al sol." },
  { from: 3, range: "3-5", label: "Moderado", color: "bg-yellow-400", box: "bg-yellow-50 text-yellow-950", text: "Usar bloqueador, lentes y gorro. Buscar sombra al mediodía." },
  { from: 6, range: "6-7", label: "Alto", color: "bg-orange-500", box: "bg-orange-50 text-orange-950", text: "Protección necesaria. Evitar exposición prolongada." },
  { from: 8, range: "8-10", label: "Muy alto", color: "bg-red-500", box: "bg-red-50 text-red-950", text: "Riesgo fuerte. Evitar sol directo entre media mañana y tarde." },
  { from: 11, range: "11+", label: "Extremo", color: "bg-fuchsia-700", box: "bg-fuchsia-50 text-fuchsia-950", text: "Riesgo extremo. Permanecer a la sombra y proteger piel y ojos." },
];

export type UVLevel = (typeof uvLevels)[number];

export function getUVLevel(uv: number): UVLevel {
  const value = Math.round(uv);
  return [...uvLevels].reverse().find((level) => value >= level.from) ?? uvLevels[0];
}

export interface SunSpan {
  level: UVLevel;
  /** Hora de inicio y de término, de 0 a 24. */
  from: number;
  to: number;
}

/** Une las horas seguidas que tienen el mismo nivel. */
export function getSunSpans(hours: { hour: number; value: number }[]): SunSpan[] {
  const spans: SunSpan[] = [];
  for (const { hour, value } of hours) {
    const level = getUVLevel(value);
    const last = spans.at(-1);
    if (last && last.level === level) last.to = hour + 1;
    else spans.push({ level, from: hour, to: hour + 1 });
  }
  return spans;
}
