import { Megaphone } from "lucide-react";
import { useI18n } from "@/store/i18n";

interface Props {
  index: number;
  compact?: boolean;
}

const ads = [
  {
    title: "Tu negocio aquí",
    text: "Llega a miles de turistas cada semana. Espacios desde $20.000/mes.",
    cta: "Quiero anunciar",
    bg: "from-coral to-amber-500",
  },
  {
    title: "Surf Shop Pacífico",
    text: "Tablas, trajes y clases para todos los niveles. 15% off esta semana.",
    cta: "Ver tienda",
    bg: "from-cyan-500 to-blue-700",
  },
  {
    title: "Hotel Bahía Azul",
    text: "Vista al mar, desayuno incluido y piscina infinita. Reserva directa.",
    cta: "Reservar",
    bg: "from-emerald-500 to-teal-700",
  },
];

export function AdSlot({ index, compact = false }: Props) {
  const ad = ads[index % ads.length];
  const { t, tx } = useI18n();
  return (
    <div
      id={index === 0 ? "publicidad" : undefined}
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${ad.bg} text-white shadow-elegant flex flex-col justify-between group cursor-pointer hover:shadow-glow transition-shadow ${
        compact ? "min-h-[180px] p-5 md:p-6" : "min-h-[320px] p-8 md:p-10"
      }`}
    >
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/15 blur-2xl group-hover:scale-110 transition-transform" />
      <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-black/20 blur-3xl" />

      <div className="relative">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] uppercase tracking-[0.18em] font-bold">
          <Megaphone className="w-3 h-3" /> {t("ad.label")}
        </div>
        <h3
          className={`font-display font-extrabold mt-4 text-balance leading-tight ${
            compact ? "text-xl md:text-2xl" : "text-3xl md:text-4xl"
          }`}
        >
          {tx(ad.title)}
        </h3>
        <p className={`${compact ? "text-xs" : "text-sm md:text-base"} opacity-90 mt-2 max-w-xs`}>
          {tx(ad.text)}
        </p>
      </div>

      <div className="relative">
        <span
          className={`inline-flex items-center gap-2 rounded-full bg-white text-foreground font-semibold shadow-soft group-hover:gap-3 transition-all ${
            compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-sm"
          }`}
        >
          {tx(ad.cta)} →
        </span>
      </div>
    </div>
  );
}
