import { ChevronRight, Store, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Business } from "@/data/businesses";
import { examples } from "@/data/examples";
import { useI18n } from "@/store/i18n";

interface Props {
  service: string;
  place: string;
  businesses: Business[];
  /** Cantidad de ejemplos que se muestran mientras no haya negocios publicados. */
  exampleCount?: number;
  /** Reemplaza el texto con la cantidad y la localidad. */
  note?: string;
  open: boolean;
  onSelect: (business: Business) => void;
  onSelectExample: () => void;
  onClose: () => void;
}

const rowClass = "flex min-h-20 w-full items-center gap-3 rounded-2xl border border-border bg-background p-3 text-left shadow-soft transition-colors hover:border-primary/40";

/** Todos los negocios de un rubro. Al tocar uno se abre su ficha. */
export function BusinessListModal({ service, place, businesses, exampleCount = 0, note, open, onSelect, onSelectExample, onClose }: Props) {
  const { lang, tx } = useI18n();
  const Icon = examples[service]?.icon ?? Store;
  const color = examples[service]?.color ?? "from-sky-500 to-blue-700";

  const drawing = (
    <span className={`grid size-full place-items-center bg-gradient-to-br ${color} text-white`}>
      <Icon className="size-7" aria-hidden="true" />
    </span>
  );

  return (
    <Dialog open={open} onOpenChange={(value) => !value && onClose()}>
      <DialogContent className="max-h-[86dvh] w-[calc(100%-1.5rem)] max-w-xl gap-0 overflow-y-auto rounded-3xl border-0 bg-card p-5 [&>button:last-child]:hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === "EN" ? "Close" : "Cerrar"}
          className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-border bg-background shadow-soft"
        >
          <X className="size-5" />
        </button>
        <DialogTitle className="pr-14 font-display text-2xl font-extrabold leading-tight text-foreground">{tx(service)}</DialogTitle>
        <DialogDescription className="mt-1 pr-14 text-base text-foreground/75">
          {note
            ? tx(note)
            : exampleCount
            ? `${exampleCount} ${lang === "EN" ? "examples in" : "ejemplos en"} ${place}`
            : `${businesses.length} ${lang === "EN" ? "in" : "en"} ${place}`}
        </DialogDescription>

        <ul className="mt-5 space-y-3">
          {businesses.map((business) => (
            <li key={business.name}>
              <button
                type="button"
                onClick={() => onSelect(business)}
                className={rowClass}
              >
                <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-white">
                  {business.logo ? (
                    <img src={business.logo} alt="" className="size-full object-contain p-1" />
                  ) : (
                    drawing
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold leading-snug text-foreground">{business.name}</span>
                  {business.address && <span className="block text-sm text-foreground/75">{business.address}</span>}
                  {business.hours && <span className="block text-sm text-foreground/75">{tx(business.hours)}</span>}
                </span>
                <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
              </button>
            </li>
          ))}
          {Array.from({ length: exampleCount }, (_, i) => (
            <li key={`ejemplo-${i}`}>
              <button type="button" onClick={onSelectExample} className={rowClass}>
                <span className={`grid size-[4.5rem] shrink-0 place-content-center rounded-xl bg-gradient-to-br text-center text-sm font-extrabold leading-tight text-white ${color}`}>
                  <span>Logo</span>
                  <span>{lang === "EN" ? "company" : "empresa"}</span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold uppercase tracking-wide text-primary">{lang === "EN" ? "Example" : "Ejemplo"} {i + 1}</span>
                  <span className="block text-lg font-bold leading-snug text-foreground">{tx("Nombre del negocio")}</span>
                  <span className="block text-sm text-foreground/75">Facebook · Instagram · WhatsApp</span>
                </span>
                <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
