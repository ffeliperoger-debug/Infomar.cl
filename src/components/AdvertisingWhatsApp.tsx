import { useState } from "react";
import { BriefcaseBusiness, ChevronRight, Lightbulb, Store, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { trackEvent } from "@/lib/analytics";
import { whatsAppLink } from "@/lib/business";
import { useI18n } from "@/store/i18n";

/** Motivos para escribir a Infomar. Cada uno abre WhatsApp con su mensaje ya escrito. */
const options = [
  {
    key: "business",
    icon: Store,
    color: "from-sky-500 to-blue-700",
    title: { es: "Publicitar mi negocio", en: "Advertise my business" },
    detail: { es: "Aparece en la guía de tu localidad", en: "Appear in your town's guide" },
    message: {
      es: ["Hola, quiero publicitar mi negocio en Infomar.", "", "Mi negocio es: ", "Localidad: "],
      en: ["Hello, I'd like to advertise my business on Infomar.", "", "My business is: ", "Town: "],
    },
  },
  {
    key: "job",
    icon: BriefcaseBusiness,
    color: "from-amber-500 to-orange-700",
    title: { es: "Publicar un trabajo", en: "Post a job" },
    detail: { es: "Gratis, para quien busca trabajadores", en: "Free, for anyone looking to hire" },
    message: {
      es: ["Hola, quiero publicar un trabajo en Infomar.", "", "Trabajo: ", "Localidad: ", "Horario: ", "Teléfono de contacto: "],
      en: ["Hello, I'd like to post a job on Infomar.", "", "Job: ", "Town: ", "Schedule: ", "Contact phone: "],
    },
  },
  {
    key: "suggestion",
    icon: Lightbulb,
    color: "from-emerald-500 to-green-700",
    title: { es: "Enviar una sugerencia", en: "Send a suggestion" },
    detail: { es: "Ayúdanos a mejorar la guía", en: "Help us improve the guide" },
    message: {
      es: ["Hola, tengo una sugerencia para Infomar.", "", "Localidad: ", "Mi sugerencia es: "],
      en: ["Hello, I have a suggestion for Infomar.", "", "Town: ", "My suggestion is: "],
    },
  },
];

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .79.8-2.93-.2-.32A8.2 8.2 0 1 1 12 20.2Zm4.7-6.1c-.26-.13-1.5-.74-1.74-.82-.23-.09-.4-.13-.57.13-.17.25-.66.82-.8.99-.15.17-.3.19-.55.06-.25-.12-1.07-.4-2.04-1.26-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.1-.52.12-.11.26-.29.39-.44.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.44-.06-.13-.57-1.38-.79-1.88-.2-.5-.41-.43-.57-.44h-.49c-.17 0-.44.06-.67.32s-.89.87-.89 2.11.91 2.45 1.04 2.62c.12.17 1.78 2.72 4.32 3.82.6.26 1.07.42 1.44.53.6.19 1.15.16 1.59.1.48-.08 1.5-.62 1.72-1.21.21-.59.21-1.1.15-1.21-.07-.11-.24-.17-.49-.3Z" />
  </svg>
);

export function AdvertisingWhatsApp() {
  const { lang } = useI18n();
  const [open, setOpen] = useState(false);
  const l = <T,>(text: { es: T; en: T }) => (lang === "ES" ? text.es : text.en);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="fixed right-4 z-30 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:right-6"
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <WhatsAppIcon className="size-4 shrink-0" />
        {l({ es: "Anuncia tu negocio aquí", en: "Advertise your business here" })}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[86dvh] w-[calc(100%-1.5rem)] max-w-md gap-0 overflow-y-auto rounded-3xl border-0 bg-card p-5 [&>button:last-child]:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={l({ es: "Cerrar", en: "Close" })}
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-border bg-background shadow-soft"
          >
            <X className="size-5" />
          </button>
          <DialogTitle className="pr-14 font-display text-2xl font-extrabold leading-tight text-foreground">
            {l({ es: "¿En qué te ayudamos?", en: "How can we help?" })}
          </DialogTitle>
          <DialogDescription className="mt-1 flex items-center gap-1.5 pr-14 text-base text-foreground/75">
            <WhatsAppIcon className="size-4 shrink-0 text-green-700" />
            {l({ es: "Te atendemos por WhatsApp", en: "We'll help you on WhatsApp" })}
          </DialogDescription>

          <ul className="mt-5 space-y-3">
            {options.map((option) => (
              <li key={option.key}>
                <a
                  href={whatsAppLink(l(option.message))}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackEvent("advertising_click", { action_type: `whatsapp_${option.key}` });
                    setOpen(false);
                  }}
                  className="flex min-h-20 items-center gap-3 rounded-2xl border border-border bg-background p-3 shadow-soft transition-colors hover:border-primary/40"
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${option.color} text-white`}>
                    <option.icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-bold leading-snug text-foreground">{l(option.title)}</span>
                    <span className="block text-sm text-foreground/75">{l(option.detail)}</span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}
