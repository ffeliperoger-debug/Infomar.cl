import { Waves, Facebook, Instagram, Mail, Phone, MessageCircle } from "lucide-react";
import { useI18n } from "@/store/i18n";

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="mt-24 border-t border-border bg-gradient-ocean">
      <div className="container mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-primary shadow-glow">
              <Waves className="w-5 h-5 text-primary-foreground" strokeWidth={2.5} />
            </span>
            <span className="font-display font-extrabold text-xl">
              INFO<span className="text-primary">MAR</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            {t("footer.about")}
          </p>
          <div className="flex gap-2 mt-5">
            {[Facebook, Instagram, Mail].map((I, i) => (
              <a key={i} href="#" className="w-9 h-9 grid place-items-center rounded-full bg-card border border-border hover:border-primary/40 hover:text-primary transition-colors">
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-bold mb-3">{t("footer.explore")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#categorias" className="hover:text-foreground">{t("footer.exploreCats")}</a></li>
            <li><a href="#info-dia" className="hover:text-foreground">{t("footer.exploreInfo")}</a></li>
            <li><a href="#servicios" className="hover:text-foreground">{t("footer.exploreServices")}</a></li>
            <li><a href="#publicidad" className="hover:text-foreground">{t("footer.exploreAds")}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold mb-3">{t("footer.contact")}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>hola@infomar.cl</li>
            <li>
              <a
                href="tel:+56900000000"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-br from-primary to-ocean-deep text-primary-foreground font-semibold text-xs shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                <Phone className="w-3 h-3" />
                Llamar ahora
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/56971742698"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-semibold text-xs shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-3 h-3" />
                WhatsApp
              </a>
            </li>
            <li>{lang === "EN" ? "Chilean coast" : "Costa de Chile"}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="container mx-auto px-4 sm:px-6 py-5 text-xs text-muted-foreground flex flex-wrap justify-between gap-3">
          <span>© {new Date().getFullYear()} INFOMAR. {t("footer.rights")}</span>
          <span>{t("footer.designed")}</span>
        </div>
      </div>
    </footer>
  );
}
