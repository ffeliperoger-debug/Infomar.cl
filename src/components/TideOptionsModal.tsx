import { ArrowUpRight, Waves, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { getTideServicesForLocation, type LocationData } from "@/data/locations";
import { useI18n } from "@/store/i18n";
import { SeaNow } from "./SeaNow";

interface Props {
  open: boolean;
  location: LocationData;
  onClose: () => void;
  onOpenUV: () => void;
}

export function TideOptionsModal({ open, location, onClose, onOpenUV }: Props) {
  const { lang, tx } = useI18n();
  const services = getTideServicesForLocation(location);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-xl p-0 overflow-hidden gap-0 rounded-3xl border-0 max-h-[86dvh] w-[calc(100%-1.5rem)] overflow-y-auto [&>button:last-child]:hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 grid place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border hover:bg-background shadow-soft"
          aria-label={tx("Cerrar")}
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-card p-6 md:p-8">
          <div className="pr-12">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-primary">
              <Waves className="w-4 h-4" />
              {tx("Información del día")}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2 leading-tight text-foreground">
              {tx("Tabla de mareas")}
            </h2>
            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
              {tx("Opciones rápidas para revisar mareas, viento, oleaje y condiciones marítimas en")} {tx(location.label)}.
            </p>
          </div>

          <SeaNow location={location} onOpenUV={onOpenUV} />

          <div className="mt-5 grid gap-2">
            {services.map((service) => {
              const url = lang === "EN" ? service.urlEn ?? service.url : service.url;

              if (!url) {
                return (
                  <div key={service.name} className="rounded-xl border border-border bg-muted/40 px-4 py-3">
                    <p className="text-sm font-semibold text-foreground">{tx(service.name)}</p>
                    {service.meta && <p className="mt-1 text-xs text-primary font-bold">{tx(service.meta)}</p>}
                  </div>
                );
              }

              return (
                <a
                  key={service.name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-primary/5 transition-colors"
                >
                  <span>{tx(service.name)}</span>
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-primary">
                    {service.meta && tx(service.meta)}
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
