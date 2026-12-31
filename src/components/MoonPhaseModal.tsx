import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { LocationData } from "@/data/locations";
import { Moon, X } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  location: LocationData;
  onClose: () => void;
}

const phaseNames = [
  "Luna nueva",
  "Creciente",
  "Cuarto creciente",
  "Gibosa creciente",
  "Luna llena",
  "Gibosa menguante",
  "Cuarto menguante",
  "Menguante",
];

const phaseSlides = [
  { name: "Luna nueva", phase: 0, text: "La luna casi no se ve. Ideal para cielos oscuros y observación de estrellas." },
  { name: "Creciente", phase: 0.125, text: "Empieza a verse una franja iluminada. La luz nocturna aumenta poco a poco." },
  { name: "Cuarto creciente", phase: 0.25, text: "Se ve media luna iluminada. Buena referencia para seguir el avance del ciclo lunar." },
  { name: "Gibosa creciente", phase: 0.375, text: "Más de la mitad está iluminada. Se acerca la luna llena." },
  { name: "Luna llena", phase: 0.5, text: "La luna se ve completamente iluminada. Hay más luz durante la noche." },
  { name: "Gibosa menguante", phase: 0.625, text: "La iluminación comienza a bajar después de luna llena." },
  { name: "Cuarto menguante", phase: 0.75, text: "Se ve media luna iluminada, ahora en disminución." },
  { name: "Menguante", phase: 0.875, text: "Queda una franja iluminada antes de volver a luna nueva." },
];

function getMoonPhase(date: Date) {
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const synodicMonth = 29.530588853;
  const daysSince = (date.getTime() - knownNewMoon) / 86_400_000;
  const age = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const phase = age / synodicMonth;
  const illumination = Math.round((0.5 - 0.5 * Math.cos(2 * Math.PI * phase)) * 100);
  const index = Math.round(phase * 8) % 8;
  const daysToFull = (14.765 - age + synodicMonth) % synodicMonth;
  const daysToNew = (synodicMonth - age) % synodicMonth;

  return {
    age,
    phase,
    illumination,
    name: phaseNames[index],
    daysToFull: Math.round(daysToFull),
    daysToNew: Math.round(daysToNew),
  };
}

function getMoonMask(phase: number) {
  const growing = phase <= 0.5;
  const lightWidth = Math.abs(phase - 0.5) * 190;
  const darkSide = growing ? "left" : "right";

  if (phase < 0.03 || phase > 0.97) {
    return "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.14), rgba(0,0,0,0.82) 62%)";
  }

  if (phase > 0.47 && phase < 0.53) {
    return "radial-gradient(circle at 38% 30%, #fff7c8, #d8d8c8 48%, #7d7d74 100%)";
  }

  return `linear-gradient(to ${darkSide}, rgba(10,12,18,0.9) ${lightWidth}%, rgba(255,255,255,0.02) ${lightWidth + 22}%)`;
}

function Moon3D({ phase, size = "h-56 w-56" }: { phase: number; size?: string }) {
  return (
    <div className={`relative mx-auto ${size} rounded-full bg-slate-950 p-4 shadow-[0_28px_70px_rgba(15,23,42,0.35)]`}>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.24),transparent_32%),radial-gradient(circle_at_70%_75%,rgba(14,165,233,0.18),transparent_38%)] blur-sm" />
      <div
        className="relative h-full w-full rounded-full bg-[radial-gradient(circle_at_32%_24%,#fff8d7,#d9d9c8_46%,#6d6f6b_100%)] shadow-[inset_-26px_-32px_42px_rgba(0,0,0,0.45),inset_18px_18px_30px_rgba(255,255,255,0.2),0_0_38px_rgba(255,244,188,0.32)]"
        style={{ transform: "rotateX(8deg) rotateY(-12deg)" }}
      >
        <div className="absolute inset-0 rounded-full" style={{ background: getMoonMask(phase) }} />
        <div className="absolute left-[24%] top-[28%] h-4 w-4 rounded-full bg-black/10 blur-[1px]" />
        <div className="absolute left-[56%] top-[42%] h-7 w-7 rounded-full bg-black/10 blur-[1px]" />
        <div className="absolute left-[42%] top-[65%] h-5 w-5 rounded-full bg-black/10 blur-[1px]" />
      </div>
    </div>
  );
}

export function MoonPhaseModal({ open, location, onClose }: Props) {
  const { lang, tx } = useI18n();
  const phase = getMoonPhase(new Date());
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const currentPhaseIndex = Math.round(phase.phase * 8) % 8;
  const today = new Date().toLocaleDateString(lang === "EN" ? "en-US" : "es-CL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  useEffect(() => {
    if (!open || !carouselApi) return;
    carouselApi.scrollTo(currentPhaseIndex);
  }, [open, carouselApi, currentPhaseIndex]);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => !nextOpen && onClose()}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden gap-0 rounded-3xl border-0 max-h-[86dvh] w-[calc(100%-1.5rem)] overflow-y-auto [&>button:last-child]:hidden">
        <button
          onClick={onClose}
          aria-label={tx("Cerrar")}
          className="absolute top-4 right-4 z-30 w-10 h-10 grid place-items-center rounded-full bg-background/90 backdrop-blur-md border border-border hover:bg-background shadow-soft"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-card p-6 md:p-8 space-y-6">
          <div className="pr-12">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-primary">
              <Moon className="w-4 h-4" />
              {tx("Información del día")}
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2 leading-tight text-foreground">
              {tx("Fase lunar en")} {tx(location.label)}
            </h2>
            <p className="mt-2 text-sm text-foreground/75 leading-relaxed">
              {tx("Vista referencial de la fase actual de la luna para orientar actividades al aire libre, pesca, fotografía y observación nocturna.")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-6 items-center">
            <Carousel setApi={setCarouselApi} opts={{ align: "center", loop: true }} className="relative px-8">
              <CarouselContent>
                {phaseSlides.map((slide, index) => (
                  <CarouselItem key={tx(slide.name)}>
                    <div className="text-center">
                      <Moon3D phase={slide.phase} />
                      <div className="mt-4">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${index === currentPhaseIndex ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                          {tx(index === currentPhaseIndex ? "Fase actual" : "Fase lunar")}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-extrabold text-foreground">{tx(slide.name)}</h3>
                        <p className="mt-1 text-xs text-foreground/70 leading-relaxed">{tx(slide.text)}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-0 bg-background/90 backdrop-blur-md border-border shadow-soft hover:bg-background" />
              <CarouselNext className="right-0 bg-background/90 backdrop-blur-md border-border shadow-soft hover:bg-background" />
            </Carousel>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] font-bold text-muted-foreground">{today}</p>
                <h3 className="font-display text-3xl font-extrabold text-foreground mt-1">{tx(phase.name)}</h3>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] font-bold text-muted-foreground">{tx("Iluminación")}</p>
                  <p className="mt-1 font-display text-2xl font-extrabold">{phase.illumination}%</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] font-bold text-muted-foreground">{tx("Edad")}</p>
                  <p className="mt-1 font-display text-2xl font-extrabold">{phase.age.toFixed(1)}d</p>
                </div>
                <div className="rounded-xl border border-border bg-muted/40 p-3">
                  <p className="text-[10px] uppercase tracking-[0.12em] font-bold text-muted-foreground">{tx("Luna llena")}</p>
                  <p className="mt-1 font-display text-2xl font-extrabold">{phase.daysToFull}d</p>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-background p-4">
                <h4 className="font-display font-bold text-sm text-foreground">{tx("Qué significa")}</h4>
                <p className="mt-1 text-sm text-foreground/75 leading-relaxed">
                  {tx("La fase lunar indica cuánto de la cara visible de la luna está iluminada por el sol. En luna llena hay más luz nocturna; en luna nueva el cielo queda más oscuro para ver estrellas.")}
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-background p-4">
                <h4 className="font-display font-bold text-sm text-foreground">{tx("Dato práctico")}</h4>
                <p className="mt-1 text-sm text-foreground/75 leading-relaxed">
                  {tx("Para pesca y observación del mar, muchas personas miran la fase lunar junto con mareas, viento y oleaje. Para fotografía nocturna, luna nueva suele favorecer cielos más oscuros.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
import { useI18n } from "@/store/i18n";
