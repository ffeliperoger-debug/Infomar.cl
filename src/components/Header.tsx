import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { openAdvertising } from "@/lib/advertise";
import { whatsAppLink } from "@/lib/business";
import { useI18n } from "@/store/i18n";

export function Header() {
  const { lang, setLang, t } = useI18n();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/60">
      <div className="container mx-auto flex min-h-16 items-center justify-between px-4 sm:min-h-20 sm:px-6">
        <a href="/" className="flex min-w-0 items-center gap-1.5 sm:gap-3">
          <span className="grid size-12 shrink-0 place-items-center sm:size-16">
            <img src="/infomar-rosa-equilibrada.svg" alt="" width={192} height={192} className="size-full scale-[1.15] object-contain" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold text-foreground">
              INFO<span className="text-primary">MAR</span>
            </span>
            <span className="relative -top-[3px] mt-0.5 text-[8px] font-semibold leading-tight text-[#006f8f] sm:text-[10px]">
              {lang === "EN" ? "Your local guide to the Chilean coast" : "Tu gu\u00eda local de la costa de Chile"}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          <button
            onClick={() => { if (window.location.pathname !== "/") { window.location.href = "/"; return; } window.scrollTo({ top: 0, behavior: "auto" }); if (window.location.hash) window.history.pushState(null, "", "/"); }}
            className="hover:text-foreground transition-colors"
          >
            {t("nav.home")}
          </button>
          <a href="/#quienes-somos" className="hover:text-foreground transition-colors">{t("nav.platform")}</a>
          <a href="/#contacto" className="hover:text-foreground transition-colors">{t("nav.contact")}</a>
        </nav>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-border bg-secondary/60 p-0.5">
            <Globe className="w-3.5 h-3.5 ml-2 text-muted-foreground" />
            {(["ES", "EN"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-all ${
                  lang === l ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <Button asChild size="sm" variant="default" className="hidden sm:inline-flex md:hidden lg:inline-flex bg-gradient-primary border-0 shadow-soft hover:shadow-glow transition-shadow">
            <a href={whatsAppLink(["Hola, quiero publicar mi negocio en Infomar.", "", "Localidad: ", "Mi negocio es: "])} target="_blank" rel="noopener noreferrer" onClick={(event) => openAdvertising(event)}>{t("header.advertise")}</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
