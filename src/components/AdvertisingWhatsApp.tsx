import { trackEvent } from "@/lib/analytics";
import { useI18n } from "@/store/i18n";

const whatsappNumber = "56971742698";
export function AdvertisingWhatsApp() {
  const { lang } = useI18n();
  const es = lang === "ES";
  const message = encodeURIComponent(es
    ? "Hola, me interesa publicitar mi negocio en Infomar. ¿Me pueden enviar más información?"
    : "Hello, I'd like to advertise my business on Infomar. Could you send me more information?");
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      onClick={() => trackEvent("advertising_click", { action_type: "whatsapp" })}
      rel="noopener noreferrer"
      aria-label={es ? "Anuncia tu negocio por WhatsApp" : "Advertise your business via WhatsApp"}
      className="fixed right-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full bg-green-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <img src="/infomar-whatsapp.png" alt="" width={32} height={32} className="size-8 shrink-0 rounded-full bg-white" />
      {es ? "Anuncia tu negocio" : "Advertise your business"}
    </a>
  );
}
