import { trackEvent } from "@/lib/analytics";

const whatsappNumber = "56971742698";
const message = encodeURIComponent("Hola, me interesa publicitar mi negocio en Infomar. ¿Me pueden enviar más información?");

export function AdvertisingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      onClick={() => trackEvent("advertising_click", { action_type: "whatsapp" })}
      rel="noopener noreferrer"
      aria-label="Anuncia tu negocio por WhatsApp"
      className="fixed right-4 z-30 inline-flex min-h-11 items-center gap-2 rounded-full bg-green-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <img src="/infomar-whatsapp.png" alt="" width={32} height={32} className="size-8 shrink-0 rounded-full bg-white" />
      Anuncia tu negocio
    </a>
  );
}
