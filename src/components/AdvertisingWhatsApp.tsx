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
      aria-label={es ? "Anuncia tu negocio aquí por WhatsApp" : "Advertise your business here via WhatsApp"}
      className="fixed right-4 z-30 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0">
        <path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .79.8-2.93-.2-.32A8.2 8.2 0 1 1 12 20.2Zm4.7-6.1c-.26-.13-1.5-.74-1.74-.82-.23-.09-.4-.13-.57.13-.17.25-.66.82-.8.99-.15.17-.3.19-.55.06-.25-.12-1.07-.4-2.04-1.26-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.1-.52.12-.11.26-.29.39-.44.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.44-.06-.13-.57-1.38-.79-1.88-.2-.5-.41-.43-.57-.44h-.49c-.17 0-.44.06-.67.32s-.89.87-.89 2.11.91 2.45 1.04 2.62c.12.17 1.78 2.72 4.32 3.82.6.26 1.07.42 1.44.53.6.19 1.15.16 1.59.1.48-.08 1.5-.62 1.72-1.21.21-.59.21-1.1.15-1.21-.07-.11-.24-.17-.49-.3Z" />
      </svg>
      {es ? "Anuncia tu negocio aquí" : "Advertise your business here"}
    </a>
  );
}
