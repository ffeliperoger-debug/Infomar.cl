import { Bus, ShieldCheck, Waves } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { useI18n } from "@/store/i18n";
import { useLocation } from "@/store/location";

interface Props {
  onOpenTides: () => void;
  onOpenBuses: () => void;
}

/** Accesos directos a lo que más se consulta. */
export function QuickAccess({ onOpenTides, onOpenBuses }: Props) {
  const { lang } = useI18n();
  const { location } = useLocation();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const buttons = [
    { key: "mareas", label: l("Mareas", "Tides"), icon: Waves, color: "bg-cyan-700", onClick: onOpenTides },
    { key: "buses", label: l("Buses", "Buses"), icon: Bus, color: "bg-amber-700", onClick: onOpenBuses },
    {
      key: "emergencias",
      label: l("Emergencias", "Emergency"),
      icon: ShieldCheck,
      color: "bg-red-700",
      onClick: () => document.getElementById("categoria-emergencias")?.scrollIntoView({ behavior: "smooth" }),
    },
  ];

  return (
    <nav data-quick-access aria-label={l("Accesos rápidos", "Quick access")} className="mx-auto mt-4 grid w-full max-w-xl grid-cols-3 gap-2 px-4 sm:px-6">
      {buttons.map(({ key, label, icon: Icon, color, onClick }) => (
        <button
          key={key}
          type="button"
          onClick={() => {
            trackEvent("quick_access", { item_name: key, location_name: location.label });
            onClick();
          }}
          className="flex min-h-24 min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-card px-1 py-3 text-[15px] font-bold text-foreground shadow-soft transition-colors hover:border-primary/40 hover:bg-primary/5"
        >
          <span className={`grid size-10 place-items-center rounded-full text-white ${color}`}>
            <Icon className="size-5" aria-hidden="true" />
          </span>
          {label}
        </button>
      ))}
    </nav>
  );
}
