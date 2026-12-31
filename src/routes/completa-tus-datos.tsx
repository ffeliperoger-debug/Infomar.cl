import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { FormField, fieldClass } from "@/components/FormField";
import { Header } from "@/components/Header";
import { trackEvent } from "@/lib/analytics";
import { openWhatsApp } from "@/lib/business";
import { I18nProvider, useI18n } from "@/store/i18n";

/** Paso posterior al pago. Es la página de regreso para las suscripciones de Mercado Pago. */
export const Route = createFileRoute("/completa-tus-datos")({
  head: () => ({
    meta: [
      { title: "Completa tus datos | INFOMAR" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: DetailsPage,
});

function DetailsPage() {
  return (
    <I18nProvider>
      <DetailsContent />
    </I18nProvider>
  );
}

function DetailsContent() {
  const { lang } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    trackEvent("business_details", { action_type: "whatsapp" });
    setWhatsappUrl(
      openWhatsApp([
        "Hola, estos son los datos que faltan de mi negocio en Infomar.",
        "",
        `Negocio: ${value("negocio")}`,
        `Teléfono: ${value("telefono")}`,
        `Dirección: ${value("direccion")}`,
        `Horario: ${value("horario")}`,
        "",
        "Adjunto las fotos a continuación.",
      ]),
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 pt-7 sm:px-6">
        <h1 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
          {l("Completa tus datos", "Complete your details")}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {l("Es el último paso. Con esto preparamos tu publicación.", "This is the last step. We'll use it to prepare your listing.")}
        </p>

        <form onSubmit={handleSubmit} onChange={() => setWhatsappUrl(null)} className="mt-6 space-y-4">
          <FormField label={l("Nombre del negocio", "Business name")}>
            <input name="negocio" required maxLength={80} autoComplete="organization" className={fieldClass} />
          </FormField>
          <FormField label={l("Teléfono o WhatsApp para tus clientes", "Phone or WhatsApp for your customers")}>
            <input
              name="telefono"
              type="tel"
              required
              maxLength={20}
              pattern="[0-9+\s\-]{8,20}"
              title={l("Escribe un teléfono de al menos 8 números", "Enter a phone number with at least 8 digits")}
              autoComplete="tel"
              placeholder="+56 9"
              className={fieldClass}
            />
          </FormField>
          <FormField label={l("Dirección", "Address")}>
            <input name="direccion" required maxLength={120} autoComplete="street-address" className={fieldClass} />
          </FormField>
          <FormField label={l("Horario de atención", "Opening hours")}>
            <input
              name="horario"
              required
              maxLength={120}
              placeholder={l("Lunes a sábado, 10:00 a 19:00", "Monday to Saturday, 10:00 to 19:00")}
              className={fieldClass}
            />
          </FormField>
          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-green-700 px-5 text-base font-bold text-white shadow-lg transition-colors hover:bg-green-800"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            {l("Enviar datos por WhatsApp", "Send details on WhatsApp")}
          </button>
        </form>

        {whatsappUrl && (
          <div role="status" className="mt-5 rounded-2xl border border-green-700/30 bg-green-50 p-4 text-sm text-green-950">
            <p>{l("Envía el mensaje que se abrió en WhatsApp y adjunta 3 fotos de tu negocio.", "Send the message that opened in WhatsApp and attach 3 photos of your business.")}</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold underline underline-offset-4">
              {l("¿No se abrió WhatsApp? Toca aquí", "WhatsApp didn't open? Tap here")}
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
