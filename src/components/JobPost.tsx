import { MessageCircle } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { whatsappNumber } from "@/lib/business";
import { useI18n } from "@/store/i18n";

interface Props {
  /** Área de trabajo en español, para el mensaje. */
  area: string;
  place: string;
}

/** Invita a dejar un dato de trabajo. Es gratis para quien ofrece y para quien busca. */
export function JobPost({ area, place }: Props) {
  const { lang } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const options = [
    { key: "ofrezco", label: l("Ofrezco trabajo", "I'm hiring"), message: "ofrezco trabajo" },
    { key: "busco", label: l("Busco trabajo", "I'm looking for work"), message: "busco trabajo" },
  ];

  return (
    <div data-job-post className="my-2 rounded-2xl border border-border bg-background p-4">
      <p className="text-base font-bold text-foreground">{l("Todavía no hay datos aquí", "Nothing here yet")}</p>
      <p className="mt-1 text-base text-foreground/80">{l("Deja el tuyo por WhatsApp.", "Send us yours on WhatsApp.")}</p>
      <div className="mt-3 grid gap-2">
        {options.map(({ key, label, message }) => (
          <a
            key={key}
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hola, ${message} y quiero publicarlo en Infomar.\n\nÁrea: ${area}\nLocalidad: ${place}\nDe qué se trata: `)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("job_post", { item_name: area, location_name: place, action_type: key })}
            className="flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-primary px-4 text-base font-bold text-primary hover:bg-primary/5"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
