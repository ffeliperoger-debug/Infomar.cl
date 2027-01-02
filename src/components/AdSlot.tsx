import { Megaphone, Star } from "lucide-react";
import { openAdvertising } from "@/lib/advertise";
import { trackEvent } from "@/lib/analytics";
import { plans } from "./PlanPicker";
import { whatsAppLink } from "@/lib/business";
import { adSpots, spotPlace, type AdSpot } from "@/data/adSpots";
import { useI18n } from "@/store/i18n";
import { useLocation } from "@/store/location";

interface Props {
  index: number;
  compact?: boolean;
  /** Número y lugar del aviso. */
  spot: AdSpot;
}

const backgrounds = ["from-coral to-amber-500", "from-cyan-500 to-blue-700", "from-emerald-500 to-teal-700"];

export function AdSlot({ index, compact = false, spot }: Props) {
  const background = backgrounds[index % backgrounds.length];
  const { location } = useLocation();
  const { lang, t, tx } = useI18n();
  const { near } = spot;
  const preferred = spot.plan === "preferente";
  const plan = plans.find((item) => item.key === spot.plan);
  const href = whatsAppLink([
    "Hola, quiero publicar mi negocio en un aviso grande de Infomar.",
    "",
    `Lugar: espacio ${spot.number}, ${spotPlace(spot, "ES", tx)}${preferred ? " (mejor ubicación)" : ""}`,
    `Localidad: ${location.label}`,
    ...(plan ? [`Precio: ${plan.price.es}`] : []),
    "",
    "Mi negocio es: ",
  ]);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        trackEvent("advertising_click", { action_type: "contact" });
        openAdvertising(event, { plan: spot.plan, spot: spot.number });
      }}
      id={index === 0 ? "publicidad" : undefined}
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${background} text-white shadow-elegant flex flex-col justify-between gap-6 group cursor-pointer hover:shadow-glow transition-shadow ${
        compact ? "min-h-[180px] p-5 md:p-6" : "min-h-[320px] p-8 md:p-10"
      }`}
    >
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/15 blur-2xl group-hover:scale-110 transition-transform" />
      <div className="absolute -bottom-16 -left-10 w-56 h-56 rounded-full bg-black/20 blur-3xl" />

      <div className="relative">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] uppercase tracking-[0.18em] font-bold">
          <Megaphone className="w-3 h-3" /> {t("ad.label")} ·{" "}
          {lang === "EN" ? `Space ${spot.number} of ${adSpots.length}` : `Espacio ${spot.number} de ${adSpots.length}`}
        </div>
        {preferred && (
          <p className="mt-3 flex items-center gap-1.5 text-base font-bold">
            <Star className="size-4 fill-current" aria-hidden="true" /> {tx("Mejor ubicación")}
          </p>
        )}
        <h3
          className={`font-display font-extrabold mt-4 text-balance leading-tight ${
            compact ? "text-xl md:text-2xl" : "text-3xl md:text-4xl"
          }`}
        >
          {tx("Tu negocio aquí")}
          {near && <span className="block text-lg font-bold">{lang === "EN" ? "next to" : "junto a"} {tx(near.title)}</span>}
        </h3>
        <p className={`${compact ? "text-xs" : "text-sm md:text-base"} opacity-90 mt-2 max-w-xs`}>
          {preferred
            ? tx("Este lugar está disponible. $29.990 + IVA al mes por localidad. IVA $5.698, total $35.688.")
            : tx("Este espacio está disponible. $19.990 + IVA al mes por localidad. IVA $3.798, total $23.788.")}
        </p>
      </div>

      <div className="relative">
        <span
          className={`inline-flex items-center gap-2 rounded-full bg-white text-foreground font-semibold shadow-soft group-hover:gap-3 transition-all ${
            compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-sm"
          }`}
        >
          {t("header.advertise")} →
        </span>
      </div>
    </a>
  );
}
